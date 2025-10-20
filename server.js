const express = require("express");
const session = require("express-session");
const path = require("path");

const app = express();
const PORT = 3000;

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
    "Dream bigger. Do bigger. - Anonymous",
];

app.use(
    session({
        secret: "visitor-counter-secret-key",
        resave: false,
        saveUninitialized: true,
        cookie: {
            maxAge: 24 * 60 * 60 * 1000,
        },
    })
);

app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
    if (!req.session.visitCount) {
        req.session.visitCount = 0;
    }

    req.session.visitCount++;

    if (!req.session.currentQuote || !req.session.isRepeating) {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        req.session.currentQuote = quotes[randomIndex];
        req.session.isRepeating = false;
    }

    res.render("index", {
        visitCount: req.session.visitCount,
        quote: req.session.currentQuote,
    });
});

app.get("/reset", (req, res) => {
    req.session.visitCount = 0;
    req.session.currentQuote = null;
    req.session.isRepeating = false;

    res.redirect("/");
});

app.get("/repeat", (req, res) => {
    req.session.isRepeating = true;

    if (req.session.visitCount > 0) {
        req.session.visitCount--;
    }

    res.redirect("/");
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log("Visit the root route (/) to see the visitor counter!");
});