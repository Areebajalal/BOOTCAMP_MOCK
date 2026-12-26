const express = require('express');
const session = require('express-session');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(session({ secret: 'change-this-text', resave: false, saveUninitialized: false }));

app.get('/api/about', (req, res) => {
    fs.readFile(path.join(__dirname, 'About.json'), 'utf8', (err, data) => {
        if (err) return res.status(500).json({ error: 'Failed to read About.json' });
        res.json(JSON.parse(data));
    });
});

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === 'smile123') {
        req.session.user = { name: 'Admin' };
        return res.json(req.session.user);
    }
    res.status(401).json({ message: 'Wrong details' });
});

app.get('/api/me', (req, res) => {
    res.json(req.session.user || null);
});

app.post('/api/logout', (req, res) => {
    req.session.destroy(() => res.json({ message: 'Logged out' }));
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));