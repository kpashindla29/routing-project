import './App.css'
import React from 'react';
import HomePage from './components/HomePage'
import { Routes,Link, Route } from 'react-router-dom'; // Import Routes and Route
import AboutUs from './components/AboutUs';
import ProfilePage from './components/ProfilePage';
import PostsPage from './components/PostsPage';
import PostDetailPage from './components/PostDetailsPage';

function App() {

  return (
    <>
       <div>
         <header>
        <h1>My Simple Blog</h1>
        <nav> {/* Navigation bar */}
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/profile">View Profile</Link></li>
            <li><Link to="/posts">View Posts</Link></li>
            
          </ul>
        </nav>
      </header>

      <main>
        <Routes> {/* Routes container */}
          <Route path="/" element={<HomePage />} /> 
          <Route path="/about" element={<AboutUs />} /> 
          <Route path="/profile" element={<ProfilePage />} /> 
          <Route path="/posts" element={<PostsPage />} /> 
          <Route path="/posts/:postId" element={<PostDetailPage />} /> 
        </Routes>
      </main>
    </div>
    </>
  )
}

export default App
