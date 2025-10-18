import React from 'react';
import { NodeViewWrapper } from '@tiptap/react';

const UrlInputNodeView = ({ editor, node, getPos, updateAttributes }) => {
  const handleSubmit = (event) => {
    event.preventDefault();
    const url = event.target.elements.url.value;
    if (url) {
      // THIS IS THE FIX: It now updates 'src' for YouTube and 'href' for Bookmarks
      updateAttributes({ href: url, src: url });
    } else {
      // If the input is empty, delete the node entirely
      editor.view.dispatch(editor.view.state.tr.delete(getPos(), getPos() + node.nodeSize));
    }
  };

  return (
    <NodeViewWrapper as="div" style={{ margin: '1rem 0' }}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px' }}>
        <input
          type="text"
          name="url"
          placeholder="Enter URL and press Enter"
          autoFocus
          style={{
            width: '100%',
            padding: '8px 12px',
            border: '1px solid #dee2e6',
            borderRadius: '4px',
          }}
        />
      </form>
    </NodeViewWrapper>
  );
};

export default UrlInputNodeView;