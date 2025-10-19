const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();
const PORT = 3000;

// Array of motivational quotes
const quotes = [
    "The only way to do great work is to love what you do. - Steve Jobs",
    "Innovation distinguishes between a leader and a follower. - Steve Jobs",
    "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
    "Success is not final, failure is not fatal: it is the courage to continue that counts. - Winston Churchill",
    "Believe you can and you're halfway there. - Theodore Roosevelt",
    "The only impossible journey is the one you never begin. - Tony Robbins",
    "Your time is limited, don't waste it living someone else's life. - Steve Jobs",
    "Don't watch the clock; do what it does. Keep going. - Sam Levenson",
    "The harder you work for something, the greater you'll feel when you achieve it. - Anonymous",
    "Dream bigger. Do bigger. - Anonymous"
];

// Configure session middleware
app.use(session({
    secret: 'visitor-counter-secret-key',
    resave: false,
    saveUninitialized: true,
    cookie: { 
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
}));

// Middleware to parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static('public'));

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Level 1: Root route with visitor counter
app.get('/', (req, res) => {
    // Initialize visit count if not exists
    if (!req.session.visitCount) {
        req.session.visitCount = 0;
    }
    
    // Increment visit count
    req.session.visitCount++;
    
    // Get a random quote (or use stored quote if repeating)
    if (!req.session.currentQuote || !req.session.isRepeating) {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        req.session.currentQuote = quotes[randomIndex];
        req.session.isRepeating = false;
    }
    
    // Render the page
    res.render('index', {
        visitCount: req.session.visitCount,
        quote: req.session.currentQuote
    });
});

// Level 2: Reset route
app.get('/reset', (req, res) => {
    // Reset visit count to 0 (will become 1 on next visit)
    req.session.visitCount = 0;
    req.session.currentQuote = null;
    req.session.isRepeating = false;
    
    // Redirect back to root
    res.redirect('/');
});

// Level 3: Repeat route
app.get('/repeat', (req, res) => {
    // Mark as repeating to maintain the same quote
    req.session.isRepeating = true;
    
    // Decrement counter so it stays the same after redirect
    if (req.session.visitCount > 0) {
        req.session.visitCount--;
    }
    
    // Redirect back to root
    res.redirect('/');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Visit the root route (/) to see the visitor counter!');
});