"""Familiar Studio order bot (@familiarstudiobot): one pass over new Telegram updates, no server, no state.

Run every few minutes by .github/workflows/order-bot.yml (GitHub Actions cron). Needs env TELEGRAM_BOT_TOKEN.
- A visitor writes to the bot (the site's order form copies the request text and opens the bot) ->
  the message is forwarded to the studio owner with a header (who, @username, id), and the visitor gets a short reply.
- /start from a visitor -> greeting with what to send.
- The owner = creator of the channel @familiar_studio (read each run with getChatAdministrators); the owner must have
  pressed Start in the bot once, otherwise Telegram does not let the bot write to him.
- The owner can answer a visitor by replying (Reply) to the bot's header message: the bot sends that text to the visitor.
Updates are confirmed with getUpdates(offset=last+1) only after they are handled, so a failed run retries them.
"""
import json, os, re, sys, urllib.request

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
    r = json.loads(urllib.request.urlopen(req, timeout=60).read())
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


def main():
    if not TOKEN:
        sys.exit('TELEGRAM_BOT_TOKEN is not set')
    ups = call('getUpdates', timeout=0, allowed_updates=['message'])
    if not ups:
        print('no new messages'); return 0
    owner = owner_id()
    for up in ups:
        if 'message' in up:
            handle(up['message'], owner)
    if not DRY:
        call('getUpdates', offset=ups[-1]['update_id'] + 1, timeout=0)
    print('handled %d update(s)' % len(ups))
    return 0


if __name__ == '__main__':
    sys.exit(main())
