const express = require('express');
const { exec } = require('child_process');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Endpoint to download a video
app.post('/download', (req, res) => {
    const { url } = req.body;
    if (!url) {
        return res.status(400).json({ error: 'URL is required' });
    }

    exec(`youtube-dl ${url}`, (error, stdout, stderr) => {
        if (error) {
            return res.status(500).json({ error: stderr || 'Error downloading video' });
        }
        res.status(200).json({ message: 'Download started', output: stdout });
    });
});

// Endpoint to search for videos
app.get('/search', (req, res) => {
    const { query } = req.query;
    if (!query) {
        return res.status(400).json({ error: 'Search query is required' });
    }

    exec(`youtube-dl 'ytsearch:${query}' --get-title`, (error, stdout, stderr) => {
        if (error) {
            return res.status(500).json({ error: stderr || 'Error searching for videos' });
        }
        const titles = stdout.split('\n').filter(Boolean);
        res.status(200).json({ videos: titles });
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
