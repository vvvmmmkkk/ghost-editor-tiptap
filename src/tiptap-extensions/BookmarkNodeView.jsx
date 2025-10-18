import React, { useEffect, useState } from 'react';
import { NodeViewWrapper } from '@tiptap/react';
import styles from './Bookmark.module.css';
import UrlInputNodeView from './UrlInputNodeView'; // Import the input component

const BookmarkCard = ({ href }) => {
  const [metadata, setMetadata] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetadata = async () => {
      setLoading(true);
      try {
        const apiUrl = `https://my-json-server.typicode.com/YOUR_USERNAME/YOUR_REPO/metadata?id=${encodeURIComponent(href)}`;
        const response = await fetch(apiUrl);
        const data = await response.json();
        setMetadata(data[0] || { title: href, url: href, description: "No metadata found." });
      } catch (error) {
        console.error("Failed to fetch bookmark metadata", error);
        setMetadata({ title: href, url: href, description: "Could not fetch metadata." });
      } finally {
        setLoading(false);
      }
    };
    if (href) fetchMetadata();
  }, [href]);

  if (loading) {
    return <div className={styles.loadingState}>Fetching bookmark...</div>;
  }

  return (
    <a href={metadata.url} target="_blank" rel="noopener noreferrer" className={styles.container}>
      <div className={styles.textContainer}>
        <div className={styles.title}>{metadata.title}</div>
        <div className={styles.description}>{metadata.description}</div>
        <div className={styles.url}>{metadata.url}</div>
      </div>
      {metadata.image && <img src={metadata.image} alt={metadata.title} className={styles.image} />}
    </a>
  );
};

const BookmarkNodeView = (props) => {
  const { href } = props.node.attrs;

  // If there's no URL yet, show the input field. Otherwise, show the card.
  return (
    <NodeViewWrapper className={styles.wrapper}>
      {href ? <BookmarkCard href={href} /> : <UrlInputNodeView {...props} />}
    </NodeViewWrapper>
  );
};

export default BookmarkNodeView;