# WhatsApp Bulk Messenger

A Node.js application that sends bulk WhatsApp messages with image attachments using whatsapp-web.js. This tool reads contacts from an Excel file and sends personalized messages with webinar/event information.

## ⚠️ Important Disclaimer

This tool is for **educational purposes only**. Sending bulk messages via WhatsApp may violate WhatsApp's Terms of Service and could result in account suspension or banning. Use responsibly and only with explicit consent from recipients.

## 📋 Prerequisites

- **Node.js** (v14 or higher)
- **Google Chrome** browser installed (required by whatsapp-web.js)
- A WhatsApp account (scanned via QR code)

## 🚀 Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd whatsapp-bulk
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

## 📁 Project Structure

```
whatsapp-bulk/
├── index.js              # Main application file
├── message.txt           # Message template
├── package.json          # Project dependencies
├── data/
│   └── contacts.xlsx     # Excel file with contacts (Name, Phone)
├── poster/
│   └── radha.jpeg        # Image to send with messages
├── .wwebjs_auth/         # WhatsApp session (auto-generated)
├── .wwebjs_cache/        # WhatsApp cache (auto-generated)
└── README.md             # This file
```

## 🔧 Configuration

### 1. Prepare Contacts

Create an Excel file (`data/contacts.xlsx`) with the following columns:

| Name  | Phone       |
|-------|-------------|
| John  | 919876543210|
| Alice | 919876543211|

**Important:** 
- Phone numbers must include country code (e.g., `91` for India)
- No spaces, dashes, or plus signs in phone numbers
- First row must be headers: `Name` and `Phone`

### 2. Edit Message Template

Open `message.txt` and customize your message. Use placeholders:
- `{name}` - Will be replaced with contact's name
- `{link}` - Will be replaced with your webinar/event link

Example:
```
Hi {name},

We are organizing a webinar on Remote Sensing & Smart Agriculture.

📅 Date: 25 March
⏰ Time: 7:00 PM

Join here:
{link}

Regards,
Team XbosonAI
```

### 3. Update Configuration in `index.js`

Edit these variables at the top of `index.js`:

```javascript
const CONTACT_FILE = 'data/contacts.xlsx';    // Path to contacts Excel file
const IMAGE_PATH = 'poster/radha.jpeg';       // Path to image to send
const MESSAGE_FILE = 'message.txt';           // Path to message template
const WEBINAR_LINK = 'https://your-webinar-link.com';  // Your actual link
```

### 4. Add Your Image

Place the image you want to send in the `poster/` directory and update `IMAGE_PATH` in `index.js`.

## ▶️ Usage

1. **Run the application:**
   ```bash
   node index.js
   ```

2. **Scan QR Code:**
   - A QR code will appear in the terminal
   - Open WhatsApp on your phone
   - Go to **Settings > Linked Devices > Link a Device**
   - Scan the QR code

3. **Wait for Messages to Send:**
   - Once authenticated, the app will automatically send messages to all contacts
   - Progress will be shown in the terminal
   - Anti-ban delay (15-25 seconds) is added between each message

## 🛡️ Anti-Ban Features

- **Random delay** between messages (15-25 seconds)
- **Error handling** to skip failed contacts
- **Headless browser disabled** for initial testing (set `headless: true` in production)

## 📝 Notes

- First run will download Chromium browser automatically
- Session is saved in `.wwebjs_auth/` - no need to scan QR every time
- To reset session, delete the `.wwebjs_auth/` folder
- Keep terminal open until all messages are sent

## 🔒 Security

- **Never commit** `.wwebjs_auth/` folder to Git (contains session data)
- **Never commit** sensitive data like API keys or personal phone numbers
- Keep your WhatsApp session secure

## 🐛 Troubleshooting

**QR code not showing?**
- Make sure your terminal supports Unicode
- Try running in a different terminal

**Message failed for a contact?**
- Check if phone number is correct
- Ensure the number has WhatsApp installed
- Check your internet connection

**Chrome/Puppeteer errors?**
- Delete `.wwebjs_auth/` and `.wwebjs_cache/` folders
- Run `npm install` again

## 📜 License

ISC

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## ⚖️ Legal Notice

By using this software, you agree to use it responsibly and in compliance with WhatsApp's Terms of Service. The developers are not responsible for any account restrictions or legal consequences arising from misuse.
