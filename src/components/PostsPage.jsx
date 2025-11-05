// src/pages/PostsPage.jsx (updated)
import React from 'react';
import { Link } from 'react-router-dom';

const dummyPosts = [
  { id: '1', title: 'First Blog Post', content: 'Content of the first post...' },
  { id: '2', title: 'Second Blog Post', content: 'Content of the second post...' },
  { id: '3', title: 'Third Blog Post', content: 'Content of the third post...' },
];

function PostsPage() {
  return (
    <div>
      <h1>All Posts</h1>
      <ul>
        {dummyPosts.map(post => (
          <li key={post.id}>
            {/* Link to a dynamic path using template literals */}
            <Link to={`/posts/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default PostsPage;