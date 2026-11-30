"""Familiar Studio: post every new public RU YouTube video to the Telegram channel @familiar_studio (owner 30.11:
«делай пост про каждый новый ролик автоматически»).

Runs on GitHub Actions (.github/workflows/announce.yml). No YouTube key: reads the public RSS feed of each channel in
bot/yt_channels_ru.json. Already announced video ids live in bot/announced.json (committed back by the workflow).
First run (no announced.json) only records what is already out and posts nothing.
MODE (env ANNOUNCE_MODE): "each" = one post per video (default); "digest" = one post listing all new videos of the run.
"""
import html, json, os, re, sys, urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
STATE = HERE / 'announced.json'
CHANNEL = '@familiar_studio'
TOKEN = os.environ.get('TELEGRAM_BOT_TOKEN', '').strip()
MODE = os.environ.get('ANNOUNCE_MODE', 'each')
MAX_PER_RUN = 6
DRY = '--dry-run' in sys.argv


def tg(method, **kw):
    if DRY:
        print('DRY', method, json.dumps(kw, ensure_ascii=False)[:300]); return {}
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
        g = lambda tag: (re.search(r'<%s>(.*?)</%s>' % (tag, tag), e, re.S) or [None, ''])[1]
        out.append({'id': g('yt:videoId'), 'title': html.unescape(g('title')), 'published': g('published'),
                    'desc': html.unescape(g('media:description'))})
    return out


def first_lines(d, limit=300):
    d = d.strip().split('\n')[0].strip()
    if len(d) <= limit:
        return d
    cut = d[:limit]
    return cut[:cut.rfind(' ')] + '…'


def main():
    chans = json.load(open(HERE / 'yt_channels_ru.json', encoding='utf-8'))
    seeded = STATE.exists()
    state = json.load(open(STATE, encoding='utf-8')) if seeded else {'ids': []}
    seen = set(state['ids'])
    new = []
    for c in chans:
        try:
            for v in feed(c['id']):
                if v['id'] and v['id'] not in seen:
                    v['channel'] = c['name']; new.append(v)
        except Exception as e:  # one bad feed must not stop the rest
            print('feed failed', c['key'], e)
    new.sort(key=lambda v: v['published'])
    if not seeded:
        state['ids'] = sorted(seen | {v['id'] for v in new})
        json.dump(state, open(STATE, 'w', encoding='utf-8'), indent=0)
        print('seeded with %d videos, nothing posted' % len(state['ids'])); return 0
    if not new:
        print('no new videos'); return 0
    batch = new[:MAX_PER_RUN]
    if MODE == 'digest':
        lines = ['🆕 <b>Новые ролики</b>', '']
        for v in batch:
            lines.append('▶️ <a href="https://youtu.be/%s">%s</a> — «%s»' % (v['id'], html.escape(v['title']), html.escape(v['channel'])))
        tg('sendMessage', chat_id=CHANNEL, text='\n'.join(lines), parse_mode='HTML', link_preview_options={'is_disabled': True})
    else:
        for v in batch:
            url = 'https://youtu.be/' + v['id']
            # no description line: in quiz/myth formats it gives the answer away
            text = '🎬 <b>%s</b>\n\n▶️ <a href="%s">Смотреть на YouTube</a> · канал «%s»' % (
                html.escape(v['title']), url, html.escape(v['channel']))
            # a vertical cover of the Short instead of a link preview: YouTube's preview card shows the description (spoiler)
            try:
                tg('sendPhoto', chat_id=CHANNEL, photo='https://i.ytimg.com/vi/%s/oar2.jpg' % v['id'], caption=text, parse_mode='HTML')
            except Exception:
                tg('sendPhoto', chat_id=CHANNEL, photo='https://i.ytimg.com/vi/%s/hqdefault.jpg' % v['id'], caption=text, parse_mode='HTML')
    if not DRY:
        state['ids'] = sorted(seen | {v['id'] for v in batch})
        json.dump(state, open(STATE, 'w', encoding='utf-8'), indent=0)
    print('posted %d (%s), %d left for the next run' % (len(batch), MODE, len(new) - len(batch)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
