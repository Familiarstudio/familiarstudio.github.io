"""Familiar Studio: announce new public RU YouTube videos in the Telegram channel @familiar_studio.

Owner 30.11: «делай пост про каждый новый ролик автоматически»; then «давай перейдем на сводку раз в пол часа на шортсы,
для длинных роликов индивидуально / в посты также добавь хэштеги».

Runs on GitHub Actions every 30 min (.github/workflows/announce.yml). No YouTube key: reads the public RSS feed of each
channel in bot/yt_channels_ru.json; a Short has a /shorts/ link in the feed, a long video a /watch link.
- Shorts that came out since the last run -> ONE digest post: the cover of the first one + a linked list + hashtags.
- Every long video -> its own post: cover, title, link, hashtags.
No description text and no YouTube link preview: both give away the answer in quiz/myth formats.
Hashtags: the channel's tag + the video's own (from its description, without #shorts), deduplicated.
Already announced ids: bot/announced.json (committed back by the workflow). First run only records what is out.
"""
import html
import json
import os
import re
import sys
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
STATE = HERE / 'announced.json'
FRESH = HERE.parent / 'data' / 'fresh.json'   # the site's «только что вышло» row reads this file
CHANNEL = '@familiar_studio'
TOKEN = os.environ.get('TELEGRAM_BOT_TOKEN', '').strip()
MAX_SHORTS = 10        # per digest; the rest go into the next one
MAX_LONG = 3           # long videos per run
DRY = '--dry-run' in sys.argv
CAPTION_MAX = 1024     # Telegram photo caption limit


def tg(method, **kw):
    if DRY:
        print('DRY', method, json.dumps(kw, ensure_ascii=False)[:1500])
        return {}
    req = urllib.request.Request('https://api.telegram.org/bot%s/%s' % (TOKEN, method), data=json.dumps(kw).encode(),
                                 headers={'Content-Type': 'application/json'})
    r = json.loads(urllib.request.urlopen(req, timeout=60).read())
    if not r.get('ok'):
        raise RuntimeError(r)
    return r['result']


def feed(cid):
    x = urllib.request.urlopen('https://www.youtube.com/feeds/videos.xml?channel_id=' + cid, timeout=30).read().decode('utf-8')
    out = []
    for e in re.findall(r'<entry>(.*?)</entry>', x, re.S):
        def g(tag):
            m = re.search(r'<%s>(.*?)</%s>' % (tag, tag), e, re.S)
            return m.group(1) if m else ''
        m = re.search(r'<link rel="alternate" href="([^"]+)"', e)
        link = m.group(1) if m else ''
        desc = html.unescape(g('media:description'))
        out.append({'id': g('yt:videoId'), 'title': html.unescape(g('title')), 'published': g('published'),
                    'short': '/shorts/' in link,
                    'tags': [t for t in re.findall(r'#\w+', desc) if t.lower() != '#shorts']})
    return out


def chan_tag(name):
    return '#' + re.sub(r'[^\w]', '', name.lower().replace('ё', 'е'))


def tags_line(vids, limit):
    """channel tags first, then the videos' own tags one per video in turn, so no single video fills the line"""
    seen, out = set(), []
    order = [v['ctag'] for v in vids]
    for i in range(max([len(v['tags']) for v in vids] + [0])):
        order += [v['tags'][i] for v in vids if i < len(v['tags'])]
    for t in order:
        if t.lower() not in seen:
            seen.add(t.lower())
            out.append(t.lower())
    return ' '.join(out[:limit])


def photo(urls, caption):
    last = None
    for u in urls:
        try:
            return tg('sendPhoto', chat_id=CHANNEL, photo=u, caption=caption, parse_mode='HTML')
        except Exception as e:  # noqa: BLE001
            last = e
    raise last


def post_digest(shorts):
    items = ['▶️ <a href="https://youtube.com/shorts/%s">%s</a> — «%s»' % (v['id'], html.escape(v['title']), html.escape(v['channel']))
             for v in shorts]
    head = '🆕 <b>Новые шортсы</b>' if len(shorts) > 1 else '🆕 <b>Новый шортс</b>'
    for limit in (12, 8, 5, 3, 0):
        text = head + '\n\n' + '\n'.join(items) + ('\n\n' + tags_line(shorts, limit) if limit else '')
        if len(re.sub('<[^>]+>', '', text)) <= CAPTION_MAX:
            first = shorts[0]['id']
            return photo(['https://i.ytimg.com/vi/%s/oar2.jpg' % first, 'https://i.ytimg.com/vi/%s/hqdefault.jpg' % first], text)
    return tg('sendMessage', chat_id=CHANNEL, text=head + '\n\n' + '\n'.join(items), parse_mode='HTML',
              link_preview_options={'is_disabled': True})


def post_long(v):
    url = 'https://youtu.be/' + v['id']
    text = '🎬 <b>%s</b>\n\n▶️ <a href="%s">Смотреть на YouTube</a> · канал «%s»\n\n%s' % (
        html.escape(v['title']), url, html.escape(v['channel']), tags_line([v], 8))
    return photo(['https://i.ytimg.com/vi/%s/maxresdefault.jpg' % v['id'], 'https://i.ytimg.com/vi/%s/hqdefault.jpg' % v['id']], text)


def main():
    chans = json.load(open(HERE / 'yt_channels_ru.json', encoding='utf-8'))
    seeded = STATE.exists()
    state = json.load(open(STATE, encoding='utf-8')) if seeded else {'ids': []}
    seen = set(state['ids'])
    new, every = [], []
    for c in chans:
        try:
            for v in feed(c['id']):
                every.append({'id': v['id'], 'title': v['title'], 'channel': c['name'], 'short': v['short'], 'published': v['published']})
                if v['id'] and v['id'] not in seen:
                    v['channel'] = c['name']
                    v['ctag'] = chan_tag(c['name'])
                    new.append(v)
        except Exception as e:  # noqa: BLE001  one bad feed must not stop the rest
            print('feed failed', c['key'], e)
    new.sort(key=lambda v: v['published'])
    every = sorted([v for v in every if v['id']], key=lambda v: v['published'], reverse=True)[:12]
    if every:
        FRESH.parent.mkdir(exist_ok=True)
        json.dump({'videos': every}, open(FRESH, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    if not seeded:
        state['ids'] = sorted(seen | {v['id'] for v in new})
        json.dump(state, open(STATE, 'w', encoding='utf-8'), indent=0)
        print('seeded with %d videos, nothing posted' % len(state['ids']))
        return 0
    shorts = [v for v in new if v['short']][:MAX_SHORTS]
    longs = [v for v in new if not v['short']][:MAX_LONG]
    done = []
    if shorts:
        post_digest(shorts)
        done += shorts
    for v in longs:
        post_long(v)
        done.append(v)
    if done and not DRY:
        state['ids'] = sorted(seen | {v['id'] for v in done})
        json.dump(state, open(STATE, 'w', encoding='utf-8'), indent=0)
    print('digest: %d shorts; long posts: %d; left for next run: %d' % (len(shorts), len(longs), len(new) - len(done)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
