import React, { useState, useEffect } from 'react';
import './app.css';

function App() {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState('');
  const [name, setName] = useState('Aya Said');

  // Charger les posts depuis le backend
  useEffect(() => {
    fetch('/api/posts')
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);

  // Ajouter un nouveau post
  const addPost = () => {
    if (newPost.trim()) {
      fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: 'https://picsum.photos/600?random=' + Date.now(), caption: newPost, likes: 0 })
      })
      .then(res => res.json())
      .then(post => {
        setPosts([post, ...posts]);
        setNewPost('');
      });
    }
  };

  // Liker un post
  const likePost = (id) => {
    const post = posts.find(p => p.id === id);
    fetch(`/api/posts/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...post, likes: post.likes + 1 })
    })
    .then(() => setPosts(posts.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p)));
  };

  return (
    <div className="instagram">
      <header>
        <h1>Instagram d'Aya</h1>
      </header>

      <div className="new-post">
        <textarea 
          placeholder="Quoi de neuf aujourd'hui ?"
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
        />
        <button onClick={addPost}>Publier</button>
      </div>

      <div className="feed">
        {posts.map(post => (
          <div key={post.id} className="post">
            <div className="post-header">
              <div className="avatar"></div>
              <strong>{name}</strong>
            </div>
            <img src={post.image} alt="post" />
            <div className="post-actions">
              <button onClick={() => likePost(post.id)} className="like">
                {post.likes > 0 && post.likes} {post.likes === 0 ? 'J’aime' : post.likes === 1 ? '1 j’aime' : post.likes + ' j’aimes'}
              </button>
              <span>{post.caption}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;