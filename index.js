const { Client, LocalAuth, MessageMedia } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const XLSX = require('xlsx');
const fs = require('fs');

// CONFIG
const CONTACT_FILE = 'data/contacts.xlsx';
const IMAGE_PATH = 'poster/radha.jpeg';
const MESSAGE_FILE = 'message.txt';
const WEBINAR_LINK = 'https://your-webinar-link.com';

// Load contacts
function loadContacts() {
    const workbook = XLSX.readFile(CONTACT_FILE);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    return XLSX.utils.sheet_to_json(sheet);
}

// Load message template
function loadMessage() {
    return fs.readFileSync(MESSAGE_FILE, 'utf-8');
}

// Format message
function formatMessage(template, name, link) {
    return template
        .replace('{name}', name)
        .replace('{link}', link);
}

// Delay function
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// WhatsApp client
const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: false, // set true after testing
        args: ['--no-sandbox']
    }
});

// QR Code
client.on('qr', qr => {
    console.log('📱 Scan this QR:');
    qrcode.generate(qr, { small: true });
});

// Ready
client.on('ready', async () => {
    console.log('✅ WhatsApp is ready!');

    const contacts = loadContacts();
    const template = loadMessage();
    const media = MessageMedia.fromFilePath(IMAGE_PATH);

    for (let contact of contacts) {
        try {
            const name = contact.Name;
            const phone = String(contact.Phone);
            const chatId = `${phone}@c.us`;

            const message = formatMessage(template, name, WEBINAR_LINK);

            console.log(`📤 Sending to ${phone}...`);

            await client.sendMessage(chatId, media, {
                caption: message
            });

            console.log(`✅ Sent to ${phone}`);

            // ⏳ Anti-ban delay (IMPORTANT)
            const waitTime = 15000 + Math.random() * 10000;
            await delay(waitTime);

        } catch (err) {
            console.log(`❌ Failed for ${contact.Phone}:`, err.message);
        }
    }

    console.log('🎉 All messages processed!');
});

client.initialize();