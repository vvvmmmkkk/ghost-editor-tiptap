import React, { useState } from 'react';
import { NodeViewWrapper } from '@tiptap/react';
import Editor from 'react-simple-code-editor';
import { highlight, languages } from 'prismjs/components/prism-core';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-markup'; // For HTML
import 'prismjs/themes/prism.css'; // We'll use a light theme

const HtmlNodeView = ({ node, updateAttributes }) => {
  const [isEditing, setIsEditing] = useState(!node.attrs.htmlContent);
  const [code, setCode] = useState(node.attrs.htmlContent || '');

  const handleBlur = () => {
    updateAttributes({ htmlContent: code });
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <NodeViewWrapper as="div" style={{ margin: '1rem 0' }}>
        <div 
          className="code-editor-container" 
          onBlur={handleBlur}
        >
          <Editor
            value={code}
            onValueChange={newCode => setCode(newCode)}
            highlight={code => (languages.markup ? highlight(code, languages.markup, 'markup') : code)}
            padding={10}
            style={{
              minHeight: '120px',
              fontFamily: '"Fira code", "Fira Mono", monospace',
              fontSize: '0.9rem',
              background: '#ffffff',           // <-- CHANGED TO WHITE
              borderRadius: '8px',
              border: '2px solid #28a745',    // <-- CHANGED TO GREEN OUTLINE
            }}
          />
        </div>
      </NodeViewWrapper>
    );
  }

  return (
    <NodeViewWrapper as="div" style={{ margin: '1rem 0' }}>
      <div
        onClick={() => setIsEditing(true)}
        dangerouslySetInnerHTML={{ __html: node.attrs.htmlContent || 'Click to edit HTML' }}
        style={{
          border: '1px dashed #adb5bd',
          padding: '1rem',
          cursor: 'pointer',
          borderRadius: '4px',
          minHeight: '40px'
        }}
      />
    </NodeViewWrapper>
  );
};

export default HtmlNodeView;