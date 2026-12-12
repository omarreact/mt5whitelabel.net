'use strict';

const fs = require('fs');
const path = require('path');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';
const ROOT = __dirname;

// Load redirects from vercel.json so clean URLs work locally as on Vercel
let redirects = [];
try {
  const vercelConfig = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  if (Array.isArray(vercelConfig.redirects)) {
    redirects = vercelConfig.redirects;
  }
} catch (err) {
  console.warn('Could not load vercel.json redirects:', err.message);
}

const redirectMap = new Map();
for (const rule of redirects) {
  if (rule && rule.source && rule.destination) {
    redirectMap.set(rule.source, {
      destination: rule.destination,
      status: rule.permanent ? 301 : 302,
    });
  }
}

app.use((req, res, next) => {
  const match = redirectMap.get(req.path);
  if (match) {
    const query = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
    return res.redirect(match.status, match.destination + query);
  }
  next();
});

// Serve static asset directories and built HTML pages
for (const dir of ['css', 'js', 'images', 'fonts', 'data', 'pages']) {
  app.use(`/${dir}`, express.static(path.join(ROOT, dir)));
}

app.get('/', (req, res) => {
  res.sendFile(path.join(ROOT, 'index.html'));
});

app.get('/index.html', (req, res) => {
  res.sendFile(path.join(ROOT, 'index.html'));
});

for (const file of ['sitemap.xml', 'robots.txt']) {
  app.get(`/${file}`, (req, res) => {
    res.sendFile(path.join(ROOT, file));
  });
}

app.get('/mt5whitelabel.net.html', (req, res) => {
  res.sendFile(path.join(ROOT, 'mt5whitelabel.net.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
