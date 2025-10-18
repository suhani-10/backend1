const express = require('express');
const app = express();
const PORT = 3000;

// ===== Logging Middleware =====
app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.url}`);
    next(); // pass control to the next middleware or route
});

// ===== Bearer Token Authentication Middleware =====
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    
    if (!authHeader) {
        return res.status(401).json({ error: "Authorization header missing" });
    }

    const token = authHeader.split(' ')[1]; // Bearer token
    if (token === 'mysecrettoken') {
        next(); // token valid, continue
    } else {
        res.status(403).json({ error: "Invalid or missing token" });
    }
}

// ===== Routes =====

// Public Route (accessible without token)
app.get('/public', (req, res) => {
    res.send("This is a public route, no authentication required.");
});

// Protected Route (requires valid Bearer token)
app.get('/protected', authenticateToken, (req, res) => {
    res.send("You have access to the protected route!");
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
