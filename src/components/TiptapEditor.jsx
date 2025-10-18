import React, { useCallback, useState } from 'react';
import { useEditor, EditorContent, BubbleMenu, FloatingMenu } from '@tiptap/react'; 
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import Placeholder from '@tiptap/extension-placeholder';
import Bookmark from '../tiptap-extensions/Bookmark.js';
import CustomYoutube from '../tiptap-extensions/CustomYoutube.js';
import CustomHtml from '../tiptap-extensions/CustomHtml.js';
import styles from './TiptapEditor.module.css';
import './EditorStyles.css';
import ImagePickerModal from './ImagePickerModal.jsx';

// Import all necessary icons
import { HiOutlineLink } from 'react-icons/hi2';
import { FaQuoteLeft } from 'react-icons/fa';
import { 
  FiImage, FiBookmark, FiYoutube, FiCode, FiDivide, 
  FiTwitter 
} from 'react-icons/fi';

const TiptapEditor = ({ content, onChange }) => {
  const [isFloatingMenuOpen, setIsFloatingMenuOpen] = useState(false);
  const [isImagePickerOpen, setIsImagePickerOpen] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3] } }),
      Link.configure({ openOnClick: true, autolink: true, linkOnPaste: true }),
      Image,
      CustomYoutube,
      Placeholder.configure({ placeholder: 'Begin writing your post…' }),
      Bookmark,
      CustomHtml,
    ],
    content: content,
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });

  // --- EDITOR COMMANDS ---
  const addImage = useCallback(() => {
    const url = window.prompt('Enter Image URL:');
    if (url) editor.chain().focus().setImage({ src: url }).run();
  }, [editor]);
  const addBookmark = useCallback(() => {
    editor.chain().focus().setBookmark({ href: null }).run();
  }, [editor]);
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
  const addYoutubeVideo = useCallback(() => {
    editor.chain().focus().setYoutubeVideo({ src: null }).run();
  }, [editor]);
  const addTwitterEmbed = useCallback(() => {
    const url = prompt('Enter Twitter Post URL');
    if (url) editor.chain().focus().insertContent(`<p>Twitter: ${url}</p>`).run();
  }, [editor]);
  const addUnsplashImage = useCallback(() => {
    setIsImagePickerOpen(true);
  }, []);
  const handleImageInsert = (url) => {
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
    setIsImagePickerOpen(false);
  };

  if (!editor) { return null; }

  const toggleFloatingMenu = () => { setIsFloatingMenuOpen(!isFloatingMenuOpen); };

  return (
    <div className="tiptap-container">
      {isImagePickerOpen && ( <ImagePickerModal onSelect={handleImageInsert} onClose={() => setIsImagePickerOpen(false)} /> )}
      
      <BubbleMenu editor={editor} tippyOptions={{ duration: 100 }} className={styles.bubbleMenu}>
        <button onClick={() => editor.chain().focus().toggleBold().run()} className={editor.isActive('bold') ? styles.isActive : ''} data-tooltip="Bold"><b>B</b></button>
        <button onClick={() => editor.chain().focus().toggleItalic().run()} className={editor.isActive('italic') ? styles.isActive : ''} data-tooltip="Italic"><i>I</i></button>
        <button onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className={editor.isActive('heading', { level: 2 }) ? styles.isActive : ''} data-tooltip="Heading 2"><b>H</b></button>
        <button onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} className={editor.isActive('heading', { level: 3 }) ? styles.isActive : ''} data-tooltip="Heading 3">H</button>
        <div className={styles.divider}></div>
        <button onClick={() => editor.chain().focus().toggleBlockquote().run()} className={editor.isActive('blockquote') ? styles.isActive : ''} data-tooltip="Blockquote"><FaQuoteLeft size={16} /></button>
        <button onClick={setLink} className={editor.isActive('link') ? styles.isActive : ''} data-tooltip="Link"><HiOutlineLink size={18} /></button>
      </BubbleMenu>

      <FloatingMenu 
        editor={editor} 
        tippyOptions={{ duration: 100, placement: 'left-start', offset: [0, 8] }}
        className={styles.floatingMenu}
        shouldShow={({ editor }) => {
          // Show the menu if the cursor is on any paragraph
          return editor.isActive('paragraph');
        }}
      >
        <div className={styles.floatingMenuTriggerContainer} onClick={toggleFloatingMenu}>
          <button className={styles.floatingMenuTrigger}>
              <svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g filter="url(#filter0_dd_1_477)"><rect x="3" y="2" width="30" height="30" rx="15" fill="#4A5565"/><path d="M18 10.125V23.875M24.875 17H11.125" stroke="#E5E7EB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></g>
                <defs><filter id="filter0_dd_1_477" x="0" y="0" width="36" height="36" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/><feOffset dy="1"/><feGaussianBlur stdDeviation="1"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0"/><feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1_477"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/><feOffset dy="1"/><feGaussianBlur stdDeviation="1.5"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"/><feBlend mode="normal" in2="effect1_dropShadow_1_477" result="effect2_dropShadow_1_477"/><feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_1_477" result="shape"/></filter></defs>
              </svg>
          </button>
          
        </div>
        
        {isFloatingMenuOpen && (
            <div className={styles.floatingMenuItems}>
                <button onClick={addImage}><FiImage size={18} /><span>Photo</span></button>
                <button onClick={() => editor.chain().focus().setHtmlBlock().run()}><FiCode size={18} /><span>HTML</span></button>
                <button onClick={() => editor.chain().focus().setHorizontalRule().run()} className={styles.isHighlight}><FiDivide size={18} /><span>Divider</span></button>
                <button onClick={addBookmark}><FiBookmark size={18} /><span>Bookmark</span></button>
                <button onClick={addYoutubeVideo}><FiYoutube size={18} /><span>Youtube</span></button>
                <button onClick={addTwitterEmbed}><FiTwitter size={18} /><span>Twitter</span></button>
                <button onClick={addUnsplashImage}><FiImage size={18} /><span>Unsplash</span></button>
            </div>
        )}
      </FloatingMenu>

      <EditorContent editor={editor} />
    </div>
  );
};

export default TiptapEditor;