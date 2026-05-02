# **What The Drawing - WTD⁉️**
Draw it. Guess it. Argue about it.  
Jump into a room, pick up the brush, and pray someone knows what you're drawing.  
Fast rounds, chaotic chat, and enough bad art to keep you laughing all night.  
Free to play. No downloads. Just vibes.

## ✨ Features
### 🖼️ Canvas
- Pencil, fill bucket, eraser, undo, redo, clear all
- Color palette + custom color picker
- Adjustable brush size
- Keyboard shortcuts for all tools
### 🎮 Gameplay
- Drawer picks 1 word from 3 options each round
- Word shown as dashes `_ _ _ _ _` with letter count
- Letters revealed progressively as timer runs down
- Close guess notification (private, only you see it)
- Points awarded for correct guesses — faster = more points
- Drawer earns points based on how many players guessed correctly
- Round end word reveal screen + final leaderboard/podium
### 🏠 Rooms
- Create private room → get shareable invite code
- Join public game with random players
- Configurable: rounds, draw time, hints count, word length limit, Max players per room, Guessed players hidden chat (Correct guessers can still chat — messages hidden from non-guessers).
- Custom word lists & categories per room
### 👥 Social
- Add / remove friends, invite them to room
- Vote to kick players
- Mute individual players
- Avatar customization + random avatar + auto-generated username
### 💬 Chat
- Live chat with message length limit
- All game events shown in chat:
  - ✅ Correct guess, 🔔 Close guess, 👋 Join/leave
  - 🗳️ Vote kick, ❤️ Like/dislike drawing
### 🔊 Audio
- Configurable sound volume
- Haptic feedback (mobile)
### 👤 User Profile
- Username + avatar they customized
- Last seen
- Stats:
  - Games played
  - Win rate
  - Best score
  - Hours played
  - Highest streak
  - Achievements
### 🏅 Achievements
Shown on profile with repeat counter (e.g. ×5 = earned 5 times)  
⚠️ Achievements marked with 🌍 only count in public games

| Achievement | Description |
|---|---|
| ⚡ Lightning | Guessed the word in under 5 seconds (before any letter is revealed) |
| 🎨 Picasso 🌍 | Every player guessed your drawing correctly |
| 🎯 Perfect Round 🌍 | Guessed every word correctly in a single round |
| 🗿 Brick Wall 🌍 | Nobody guessed your drawing — at least 4 players in room |
| 🕵️ Detective | Guessed correctly with only 1 letter revealed and after 5+ seconds |
| 📅 Veteran | Played 100 games total (public or private) |
| 🧊 Ice Cold | Guessed correctly in the last second before time ran out |
| 🎭 Showoff 🌍 | Every single player liked your drawing |
| 🎪 Crowd Pleaser 🌍 | Received 10+ likes but not from every player |
| 💀 Unlucky 🌍 | Lost a game by exactly 1 point — at least 4 players in room |

## 🛠 Tech Stack
```
Frontend   →  React.js + Vite
Language   →  TypeScript (frontend + backend)
Real-time  →  Socket.io
Backend    →  Node.js + Express + Socket.io
Game State →  In-memory (per room, per session)
Cache      →  Redis (Socket.io adapter + sessions)
Database   →  PostgreSQL
```
