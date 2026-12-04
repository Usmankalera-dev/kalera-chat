# Kalera Chat

A WhatsApp-Web-style chat app. Fully static — no backend, no server, no external files.

## Open it

Open `index.html` in any browser, or serve the folder:

```
python3 -m http.server 8000
```

then visit `http://localhost:8000`.

## What works

- 8 demo contacts with pre-filled chat histories
- Search contacts, unread badges, online status
- Send messages (Enter or send button) with tick states: single tick, double tick after 1s, blue ticks after 2s
- Contacts reply automatically after a short "typing..." pause
- Emoji picker, dark-mode toggle, 12-hour timestamps, "Today" divider
- Responsive: contact list or chat view on narrow screens, with a back button

## Note

This is a local demo. All chats are stored only in your browser's localStorage — nothing leaves your device, and no real messages are sent to anyone.
