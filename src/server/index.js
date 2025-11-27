const express = require('express');
const path = require('path');
const app = express();
app.use(express.json());

let posts = [];

// API routes
app.get('/api/posts', (req, res) => res.json(posts));
app.post('/api/posts', (req, res) => {
  const post = { id: Date.now(), ...req.body };
  posts.unshift(post);
  res.json(post);
});
app.put('/api/posts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  posts = posts.map(p => p.id === id ? { ...p, ...req.body } : p);
  res.json(posts.find(p => p.id === id));
});

// Servir le frontend
app.use(express.static(path.join(__dirname, '../../dist')));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));