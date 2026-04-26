# 📺 Samsung Smart TV Remote Controller (Node.js)

Control your Samsung Smart TV via WebSocket using Node.js.  
This project allows you to send remote key commands and automate flows like **Digiturk setup** directly from your terminal.

---

## 🚀 Features

- 📡 Connect to Samsung Smart TV via WebSocket (ws / wss)
- 🎮 Send remote control key commands (volume, channel, navigation, etc.)
- 🤖 Automated Digiturk setup flow
- 🔁 Auto reconnect on connection loss
- 💻 Interactive CLI menu

---

## 📦 Installation

```bash
git clone https://github.com/estizm/smart-tv-control.git
cd samsung-tv-remote
npm install

⚙️ Configuration

Update the following variables in your script:

const TV_IP = '192.168.1.108'; // Your TV IP address
const TV_PORT = 8002;          // Default Samsung port
const USE_WSS = true;          // Use secure connection (recommended)


▶️ Usage

node est.js


After running, you will see:

📌 Main Menu:
1️⃣  Start Digiturk Auto Setup
2️⃣  Send Manual Key
3️⃣  Exit

🎮 Supported Keys

You can send these commands:

power
volup
voldown
mute
chup
chdown
menu
home
enter
back
up
down
left
right
source
info

Example:

Tuş komutu: volup

🤖 Digiturk Auto Setup

Automates a sequence of remote key presses to complete Digiturk installation.

To start:

Select: 1

🔁 Auto Reconnect

If the connection drops, the app automatically reconnects every 5 seconds.

⚠️ Requirements
	•	Samsung Smart TV (with remote API enabled)
	•	Same network (TV + computer)
	•	Node.js v14+

🧠 How It Works

The app connects to:

/api/v2/channels/samsung.remote.control

And sends commands like:

{
  "method": "ms.remote.control",
  "params": {
    "Cmd": "Click",
    "DataOfCmd": "KEY_VOLUP",
    "Option": "false",
    "TypeOfRemote": "SendRemoteKey"
  }
}

📌 Notes
	•	First connection may require TV authorization
	•	Make sure your TV IP is correct
	•	Ensure both devices are on the same network
