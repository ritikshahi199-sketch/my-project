const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// 'public' folder se static files (images, html) serve karne ke liye
app.use(express.static(path.join(__dirname, 'public')));

// Default Route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start Server
app.listen(PORT, () => {
    console.log(`Dr. P.K. Rai Portal running at: http://localhost:${PORT}`);
});