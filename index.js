const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');
const expressLayouts = require('express-ejs-layouts');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use('/assets', express.static('assets'));

// Set EJS as templating engine and configure layouts
app.set('view engine', 'ejs');
app.use(expressLayouts);
app.set('layout', 'layout');

// Routes
app.get('/', (req, res) => {
    res.render('index');
});

app.get('/wall', (req, res) => {
    delete require.cache[require.resolve('./data/messages-new.json')];
    const { messages } = require('./data/messages-new.json');
    res.render('wall', { messages });
});

app.post('/wall/message', (req, res) => {
    const messagesPath = path.join(__dirname, 'data', 'messages-new.json');
    delete require.cache[require.resolve(messagesPath)];
    const data = require(messagesPath);
    
    const newMessage = {
        id: Date.now(),
        sender: req.body.name,
        message: req.body.message,
        image: 'https://images.unsplash.com/photo-1522307837370-cc113a36b784?w=600', // Default image
        type: 'friend',
        date: new Date().toISOString().split('T')[0]
    };
    
    data.messages.push(newMessage);
    fs.writeFileSync(messagesPath, JSON.stringify(data, null, 2));
    res.status(200).json({ success: true });
});

app.get('/media', (req, res) => {
    res.render('media');
});

app.get('/timeline', (req, res) => {
    delete require.cache[require.resolve('./data/timeline-new.json')];
    const { timeline } = require('./data/timeline-new.json');
    res.render('timeline', { events: timeline });
});

app.get('/gallery', (req, res) => {
    delete require.cache[require.resolve('./data/gallery-new.json')];
    const { gallery } = require('./data/gallery-new.json');
    res.render('gallery', { gallery });
});

app.get('/fun', (req, res) => {
    res.render('fun');
});

app.get('/secret', (req, res) => {
    res.render('secret');
});

// Guestbook routes
app.get('/guest', (req, res) => {
    const guestbook = require('./data/guestbook.json');
    res.render('guest', { entries: guestbook });
});

app.post('/guest', (req, res) => {
    const guestbookPath = path.join(__dirname, 'data', 'guestbook.json');
    const guestbook = require(guestbookPath);
    
    const newEntry = {
        id: Date.now(),
        name: req.body.name,
        message: req.body.message,
        timestamp: new Date().toISOString()
    };
    
    guestbook.push(newEntry);
    fs.writeFileSync(guestbookPath, JSON.stringify(guestbook, null, 2));
    
    res.redirect('/guest');
});

// QR Code route
app.get('/treasure', (req, res) => {
    res.render('treasure');
});

app.get('/api/qrcodes', async (req, res) => {
    const QRCode = require('qrcode');
    const treasureMessages = [
        'You make every day special! 💖',
        'Our love story is my favorite! 💑',
        'You\'re the best thing that\'s ever happened to me! 🌟',
        'Happy Birthday my love! Here\'s to many more adventures together! 🎉'
    ];
    
    try {
        const qrCodes = await Promise.all(
            treasureMessages.map(msg => 
                QRCode.toDataURL(msg, {
                    color: {
                        dark: '#ff69b4',
                        light: '#ffffff'
                    }
                })
            )
        );
        res.json(qrCodes);
    } catch (err) {
        console.error('QR Code generation error:', err);
        res.status(500).json({ error: 'Failed to generate QR codes' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});