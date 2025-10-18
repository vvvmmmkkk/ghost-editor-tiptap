import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usePostStore } from '../store/postStore';
import { FiEdit, FiTrash2, FiPlus, FiSearch } from 'react-icons/fi';
import styles from './HomePage.module.css';

const PostItem = ({ post }) => {
  const deletePost = usePostStore((state) => state.deletePost);
  const description = post.content.replace(/<[^>]+>/g, '').substring(0, 100) + '...';

  return (
    <div className={styles.postItem}>
      <div className={styles.postContent}>
        <h2 className={styles.postTitle}>{post.title || 'Untitled'}</h2>
        <p className={styles.postDescription}>{description}</p>
      </div>
      <div className={styles.postActions}>
        <Link to={`/editor/${post.id}`} className={styles.actionButton}>
          <FiEdit size={18} />
        </Link>
        <button onClick={() => deletePost(post.id)} className={`${styles.actionButton} ${styles.deleteButton}`}>
          <FiTrash2 size={18} />
        </button>
      </div>
    </div>
  );
};

const HomePage = () => {
  const posts = usePostStore((state) => state.posts);
  const navigate = useNavigate();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredPosts, setFilteredPosts] = useState(posts);

  // This effect filters the posts whenever the search term or the original post list changes
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredPosts(posts);
    } else {
      const lowercasedFilter = searchTerm.toLowerCase();
      const filtered = posts.filter(post =>
        (post.title?.toLowerCase() || '').includes(lowercasedFilter) ||
        (post.content?.toLowerCase() || '').includes(lowercasedFilter)
      );
      setFilteredPosts(filtered);
    }
  }, [searchTerm, posts]);
  
  const createNewPost = () => navigate('/editor/new');

  return (
    <div className={styles.container}>
      <div className={styles.mainContent}>
        <header className={styles.header}>
          <h1 className={styles.pageTitle}>Posts</h1>
          <div className={styles.actionsHeader}>
            <div className={styles.searchContainer}>
              <FiSearch className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search Posts"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={styles.searchInput}
              />
            </div>
            <button onClick={createNewPost} className={styles.newPostButton}>
              <FiPlus /> New post
            </button>
          </div>
        </header>
        <div className={styles.postsList}>
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => <PostItem key={post.id} post={post} />)
          ) : (
            <p className={styles.noPosts}>No posts found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;