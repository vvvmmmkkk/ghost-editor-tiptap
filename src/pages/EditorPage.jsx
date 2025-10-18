import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePostStore } from '../store/postStore';
import TiptapEditor from '../components/TiptapEditor';
import debounce from 'lodash.debounce';
import styles from './EditorPage.module.css';
import { FiUploadCloud } from 'react-icons/fi';

const EditorPage = () => {
  const { postId } = useParams();
  const navigate = useNavigate();
  const { getPostById, addPost, updatePost } = usePostStore();

  const [currentPost, setCurrentPost] = useState(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [featuredImage, setFeaturedImage] = useState('');
  const [savedStatus, setSavedStatus] = useState('Saved');
  const fileInputRef = useRef(null);

  useEffect(() => {
    let post;
    if (postId) {
      post = getPostById(postId);
      if (!post) return navigate('/');
    } else {
      post = { id: Date.now().toString(), title: '', content: '', featuredImage: '' };
      addPost(post);
      navigate(`/editor/${post.id}`, { replace: true });
    }
    setCurrentPost(post);
    setTitle(post.title);
    setContent(post.content);
    setFeaturedImage(post.featuredImage || '');
  }, [postId, getPostById, addPost, navigate]);

  const debouncedUpdate = useCallback(
    debounce((postToUpdate) => {
      updatePost(postToUpdate);
      setSavedStatus('Saved');
    }, 1500), []
  );
  
  const handleUpdate = (field, value) => {
    setSavedStatus('Saving...');
    // Create a complete, up-to-date post object for debouncing
    const fullPost = { 
      id: currentPost.id, 
      title: field === 'title' ? value : title,
      content: field === 'content' ? value : content,
      featuredImage: field === 'featuredImage' ? value : featuredImage
    };
    debouncedUpdate(fullPost);
  };

  const handleCoverImageUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result;
      setFeaturedImage(base64String);
      // Directly call handleUpdate for the new image
      handleUpdate('featuredImage', base64String); 
    };
    reader.readAsDataURL(file);
  };
  
  if (!currentPost) return <div>Loading...</div>;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <button onClick={() => navigate('/')} className={styles.backButton}>&larr; Posts</button>
          <span className={styles.saveStatus}>Draft - {savedStatus}</span>
        </div>
        <div className={styles.headerRight}>
          <button className={styles.previewButton}>Preview</button>
          <button className={styles.publishButton}>Publish</button>
        </div>
      </header>
      <main className={styles.editorArea}>
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleCoverImageUpload} 
          style={{ display: 'none' }}
          accept="image/png, image/jpeg, image/gif"
        />
        
        {featuredImage ? (
          <img 
            src={featuredImage} 
            alt="Post cover" 
            className={styles.postCoverImage} 
            onClick={() => fileInputRef.current.click()} 
          />
        ) : (
          <div className={styles.postCover} onClick={() => fileInputRef.current.click()}>
            <FiUploadCloud size={24} />
            <span>Click to upload post cover</span>
            <p>SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
          </div>
        )}

        <textarea
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            handleUpdate('title', e.target.value);
          }}
          placeholder="Post title"
          className={styles.titleInput}
        />
        <TiptapEditor
          content={content}
          onChange={(newContent) => {
            setContent(newContent);
            handleUpdate('content', newContent);
          }}
        />
      </main>
    </div>
  );
};

export default EditorPage;