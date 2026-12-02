"""Familiar Studio order bot (@familiarstudiobot): one pass over new Telegram updates, no server, no state.

Run every few minutes by .github/workflows/order-bot.yml (GitHub Actions cron). Needs env TELEGRAM_BOT_TOKEN.
- A visitor writes to the bot (the site's order form copies the request text and opens the bot) ->
  the message is forwarded to the studio owner with a header (who, @username, id), and the visitor gets a short reply.
- /start from a visitor -> greeting with what to send.
- The owner = creator of the channel @familiar_studio (read each run with getChatAdministrators); the owner must have
  pressed Start in the bot once, otherwise Telegram does not let the bot write to him.
- The owner can answer a visitor by replying (Reply) to the bot's header message: the bot sends that text to the visitor.
Updates are confirmed with getUpdates(offset=last+1) only after they are handled, so a failed run retries them.

Moderation of the channel's discussion group (owner 01.12: «сделай чтобы бот модерировал группу - банил рекламу, запрещенный
контент и тд»). The bot must be an admin of the group with «delete messages» and «ban users». Admins, the owner, the channel's
own posts and their automatic forwards are never touched. For everyone else:
- BAN (delete + ban): ads and forbidden content by keywords (casino/bets, crypto/earnings schemes, porn, drugs, weapons), a
  message sent as another channel, executable files, a new member whose name is an ad.
- DELETE: links (any url, t.me, www., domain), @mentions of other channels or bots, forwarded messages, invite links.
- Join/leave service messages are deleted to keep the thread clean.
The owner gets one short note per run with what was banned. --self-test runs the rules on sample messages, no network.
"""
import json, os, re, sys, time, urllib.error, urllib.request

TOKEN = os.environ.get('TELEGRAM_BOT_TOKEN', '').strip()
API = 'https://api.telegram.org/bot%s/' % TOKEN
CHANNEL = '@familiar_studio'
DRY = '--dry-run' in sys.argv

GREET = ('Здравствуйте! Это бот студии Familiar.\n\n'
         'Чтобы заказать ролик, отправьте сюда одним сообщением текст заявки: что за ролик, для кого, '
         'сроки и бюджет, если они есть. Если вы заполняли форму на сайте, текст уже скопирован, его достаточно вставить.\n\n'
         'Мы прочитаем заявку и ответим вам здесь же, в этом чате.')
THANKS = 'Спасибо, заявка получена. Мы ответим вам в этом чате.'
GREET_EN = ('Hi! This is the Familiar studio bot.\n\nTo order a video, send your request here in one message: what the video '
            'is about, who it is for, deadline and budget if you have them. If you used the form on the site, the text is '
            'already copied, just paste it.\n\nWe will read it and reply right here.')
THANKS_EN = 'Thank you, we got your request. We will reply in this chat.'


def call(method, **params):
    req = urllib.request.Request(API + method, data=json.dumps(params).encode(), headers={'Content-Type': 'application/json'})
    for attempt in range(3):                   # Telegram sometimes resets the connection from GitHub runners
        try:
            r = json.loads(urllib.request.urlopen(req, timeout=30).read())
            break
        except (urllib.error.URLError, ConnectionError, TimeoutError) as e:
            if isinstance(e, urllib.error.HTTPError) or attempt == 2:
                raise
            print('%s: network error %s, retry %d' % (method, e, attempt + 1)); time.sleep(5 * (attempt + 1))
    if not r.get('ok'):
        raise RuntimeError('%s: %s' % (method, r.get('description')))
    return r['result']


def send(chat_id, text, **kw):
    if DRY:
        print('DRY send to %s: %s' % (chat_id, text[:120].replace('\n', ' '))); return {'message_id': 0}
    return call('sendMessage', chat_id=chat_id, text=text, **kw)


def owner_id():
    for a in call('getChatAdministrators', chat_id=CHANNEL):
        if a.get('status') == 'creator':
            return a['user']['id']
    raise RuntimeError('no creator found in %s' % CHANNEL)


def who(u):
    name = ' '.join(x for x in (u.get('first_name'), u.get('last_name')) if x)
    return '%s%s (id %s)' % (name or 'без имени', ' @' + u['username'] if u.get('username') else '', u['id'])


OWN_HANDLES = {'familiar_studio', 'familiarstudiobot'}
# HARD: banned on sight. SOFT: ordinary words in a discussion («ставки», «крипта», «инвестиции» in a video about history or
# money) - banned only together with a contact hook (a link, an @mention, «в лс», «пиши»), otherwise left alone.
BAN_WORDS = re.compile(
    r'казино|casino|букмекер|1xbet|1хбет|ставки на спорт|бонус \d+ ?%|фриспин|'
    r'заработ\w* от \d|доход от \d|пассивн\w* доход|быстрые деньги|пиши в (?:лс|личку)|пишите в (?:лс|личку)|'
    r'порно|porn|xxx|onlyfans|онлифанс|эскорт|escort|nudes|интим ?услуг|'
    r'наркот|закладк|гашиш|кокаин|cocaine|'
    r'купить оружие|оружи[ея] купить|'
    r'накрутк|подписчиков дешево|продам аккаунт|купить аккаунт', re.I)
SOFT_WORDS = re.compile(r'\bкрипт|crypto|bitcoin|биткоин|usdt|трейдинг|инвестиц|ставк|подработк|заработ|18\+|интим', re.I)
HOOK = re.compile(r'\bв лс\b|\bв личк|\bпиши\b|\bпишите\b|\bdm\b|https?://|t\.me/|@[A-Za-z]\w{3,}', re.I)
LINK = re.compile(r'https?://|www\.|t\.me/|telegram\.me/|tg://|\b[\w-]+\.(?:com|ru|net|org|io|me|xyz|info|top|site|online|shop|club|pro|link|live|ua|by|kz|cc)\b', re.I)
MENTION = re.compile(r'@([A-Za-z][\w]{3,})')
BAD_FILES = re.compile(r'\.(?:apk|exe|bat|cmd|scr|msi|js|vbs|jar)$', re.I)


def verdict(m):
    """('ban'|'delete'|None, reason) for one group message; pure function, used by --self-test"""
    text = (m.get('text') or m.get('caption') or '')
    name = ' '.join(x for x in (m.get('from', {}).get('first_name'), m.get('from', {}).get('last_name')) if x)
    if m.get('new_chat_members'):
        for u in m['new_chat_members']:
            n = ' '.join(x for x in (u.get('first_name'), u.get('last_name'), u.get('username')) if x)
            if BAN_WORDS.search(n) or SOFT_WORDS.search(n) or LINK.search(n):   # a name is not a discussion: soft words count
                return 'ban_joiner', 'ad in the name of a new member: ' + n[:60]
        return 'delete', 'join message'
    if m.get('left_chat_member'):
        return 'delete', 'leave message'
    if BAN_WORDS.search(text) or BAN_WORDS.search(name):
        return 'ban', 'forbidden/ad words: ' + (BAN_WORDS.search(text) or BAN_WORDS.search(name)).group(0)
    soft = SOFT_WORDS.search(text)
    if soft and HOOK.search(text) and not all(h.lower() in OWN_HANDLES for h in MENTION.findall(text) or ['x']):
        return 'ban', 'ad: «%s» + a contact hook' % soft.group(0)
    if soft and re.search(r'\bв лс\b|\bв личк', text, re.I):
        return 'ban', 'ad: «%s» + «в лс»' % soft.group(0)
    doc = m.get('document') or {}
    if BAD_FILES.search(doc.get('file_name') or ''):
        return 'ban', 'executable file ' + doc.get('file_name', '')
    if m.get('forward_origin') or m.get('forward_from') or m.get('forward_from_chat'):
        return 'delete', 'forwarded message'
    ents = (m.get('entities') or []) + (m.get('caption_entities') or [])
    if any(e.get('type') in ('url', 'text_link') for e in ents) or LINK.search(text):
        return 'delete', 'link'
    for h in MENTION.findall(text):
        if h.lower() not in OWN_HANDLES:
            return 'delete', 'mention @' + h
    return None, ''


def moderate(m, group_admins, channel_id, notes):
    chat_id = m['chat']['id']
    u = m.get('from', {})
    sc = m.get('sender_chat')
    if m.get('is_automatic_forward') or (sc and sc.get('id') in (channel_id, chat_id)):
        return                                         # the channel's own posts and anonymous admins
    if u.get('id') in group_admins and not m.get('new_chat_members'):
        return
    if sc:                                             # someone writing as another channel
        act, why = 'ban_chat', 'message sent as channel ' + (sc.get('title') or str(sc.get('id')))
    else:
        act, why = verdict(m)
    if not act:
        return
    if DRY:
        print('DRY moderation %s: %s (%s)' % (act, why, (m.get('text') or '')[:60])); return
    try:
        call('deleteMessage', chat_id=chat_id, message_id=m['message_id'])
    except RuntimeError:
        pass                                           # already gone
    if act == 'ban':
        call('banChatMember', chat_id=chat_id, user_id=u['id'], revoke_messages=True)
        notes.append('бан: %s — %s' % (who(u), why))
    elif act == 'ban_joiner':
        for nu in m['new_chat_members']:
            call('banChatMember', chat_id=chat_id, user_id=nu['id'], revoke_messages=True)
        notes.append('бан при входе: %s' % why)
    elif act == 'ban_chat':
        call('banChatSenderChat', chat_id=chat_id, sender_chat_id=sc['id'])
        notes.append('бан канала: %s' % why)


def handle(m, owner):
    chat = m['chat']
    if chat.get('type') != 'private':
        return
    u = m.get('from', {})
    en = (u.get('language_code') or '').startswith('en')
    text = m.get('text') or m.get('caption') or ''
    if u.get('id') == owner:
        r = m.get('reply_to_message') or {}
        found = re.search(r'\(id (\d+)\)', r.get('text') or '')
        if found and text:
            send(int(found.group(1)), text)
            send(owner, 'Отправлено.')
        elif text.startswith('/start'):
            send(owner, 'Бот работает. Заявки с сайта будут приходить сюда. Чтобы ответить клиенту, ответьте (Reply) на сообщение с заголовком заявки.')
        return
    if text.startswith('/start'):
        send(chat['id'], GREET_EN if en else GREET)
        if owner:
            send(owner, 'Открыл бота (ещё без заявки): ' + who(u))
        return
    if owner:
        send(owner, '🎬 Новая заявка от ' + who(u))
        if not DRY:
            call('forwardMessage', chat_id=owner, from_chat_id=chat['id'], message_id=m['message_id'])
    send(chat['id'], THANKS_EN if en else THANKS)


def self_test():
    S = lambda **k: dict(chat={'id': -1, 'type': 'supergroup'}, message_id=1, **{'from': {'id': 5, 'first_name': 'Ann'}}, **k)
    cases = [
        (S(text='Классный ролик! Снимите про Байкал'), None),
        (S(text='а что на дне Марианской впадины?'), None),
        (S(text='Пишите @familiarstudiobot, хочу заказать'), None),
        (S(text='Заработок от 5000 в день, пиши в личку'), 'ban'),
        (S(text='Лучшее казино, бонус 200%'), 'ban'),
        (S(text='порно тут'), 'ban'),
        (S(text='заходи на мой канал t.me/spamchannel'), 'delete'),
        (S(text='смотри site.ru'), 'delete'),
        (S(text='подписывайтесь @SpamChannelXYZ'), 'delete'),
        (S(text='x', forward_origin={'type': 'channel'}), 'delete'),
        (S(document={'file_name': 'game.apk'}), 'ban'),
        (S(new_chat_members=[{'id': 7, 'first_name': 'Крипта заработок'}]), 'ban_joiner'),
        (S(new_chat_members=[{'id': 8, 'first_name': 'Иван'}]), 'delete'),
        (S(text='Ставлю лайк, ставки сделаны — шучу, просто топ'), None),
        (S(text='Снимите про крипту и биткоин, как он появился'), None),
        (S(text='Скрипт ролика топ, манускрипт тоже'), None),
        (S(text='Инвестиции в метро окупились?'), None),
        (S(text='Крипта x10, пиши в лс'), 'ban'),
        (S(text='Подработка на дому https://job.example'), 'ban'),
        (S(text='Заработок от 5000 в день'), 'ban'),
    ]
    bad = 0
    for m, want in cases:
        got = verdict(m)[0]
        ok = got == want
        bad += not ok
        print('%s  %-10s %s' % ('PASS' if ok else 'FAIL', got, (m.get('text') or m.get('document', {}).get('file_name') or 'join')[:50]))
    print('ALL PASSED' if not bad else '%d FAILED' % bad)
    return 1 if bad else 0


def main():
    if '--self-test' in sys.argv:
        return self_test()
    if not TOKEN:
        sys.exit('TELEGRAM_BOT_TOKEN is not set')
    try:
        ups = call('getUpdates', timeout=0, allowed_updates=['message', 'edited_message'])
    except (urllib.error.URLError, ConnectionError, TimeoutError) as e:
        if isinstance(e, urllib.error.HTTPError):
            raise
        print('Telegram unreachable (%s); nothing was read, the next run picks the messages up' % e); return 0
    if not ups:
        print('no new messages'); return 0
    owner = owner_id()
    channel = call('getChat', chat_id=CHANNEL)
    group = channel.get('linked_chat_id')
    admins = {a['user']['id'] for a in call('getChatAdministrators', chat_id=group)} if group else set()
    notes = []
    for up in ups:
        m = up.get('message') or up.get('edited_message')
        if not m:
            continue
        if group and m['chat']['id'] == group:
            try:
                moderate(m, admins, channel['id'], notes)
            except RuntimeError as e:                  # e.g. the bot is not an admin yet: keep the order flow working
                print('moderation skipped: %s' % e)
        elif 'message' in up:
            handle(m, owner)
    if notes and owner:
        send(owner, '🛡 Модерация обсуждений:\n' + '\n'.join(notes[:20]))
    if not DRY:
        call('getUpdates', offset=ups[-1]['update_id'] + 1, timeout=0)
    print('handled %d update(s), moderation actions with bans: %d' % (len(ups), len(notes)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
