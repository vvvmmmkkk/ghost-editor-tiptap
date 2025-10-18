import React, { useCallback } from 'react';
// 1. IMPORT THE BOOKMARK ICON
import { FiBold, FiItalic, FiLink, FiImage, FiBookmark } from 'react-icons/fi';
import styles from './TiptapEditor.module.css';

const EditorToolbar = ({ editor }) => {
  if (!editor) {
    return null;
  }
    
  const setLink = useCallback(() => {
    const previousUrl = editor.getAttributes('link').href;
    const url = window.prompt('URL', previousUrl);
    if (url === null) return;
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  }, [editor]);
  
  const addImage = useCallback(() => {
    const url = window.prompt('Enter Image URL:');
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  }, [editor]);

  // 2. ADD A NEW FUNCTION FOR THE BOOKMARK
  const addBookmark = useCallback(() => {
    const url = window.prompt('Enter URL to bookmark:');
    if (url) {
      // This calls the command we created in the extension
      editor.chain().focus().setBookmark({ href: url }).run();
    }
  }, [editor]);

  return (
    <div className={styles.toolbar}>
      <button 
        onClick={() => editor.chain().focus().toggleBold().run()} 
        className={editor.isActive('bold') ? styles.isActive : styles.menuButton}
      >
        <FiBold />
      </button>
      <button 
        onClick={() => editor.chain().focus().toggleItalic().run()} 
        className={editor.isActive('italic') ? styles.isActive : styles.menuButton}
      >
        <FiItalic />
      </button>
      <button 
        onClick={setLink} 
        className={editor.isActive('link') ? styles.isActive : styles.menuButton}
      >
        <FiLink />
      </button>
      <button onClick={addImage} className={styles.menuButton}>
        <FiImage />
      </button>

      {/* 3. ADD THE NEW BOOKMARK BUTTON */}
      <button onClick={addBookmark} className={styles.menuButton}>
        <FiBookmark />
      </button>
    </div>
  );
};

export default EditorToolbar;