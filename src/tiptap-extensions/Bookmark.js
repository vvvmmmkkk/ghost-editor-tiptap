import { Node, mergeAttributes } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';
import BookmarkNodeView from './BookmarkNodeView';

export default Node.create({
  // A unique name for the node
  name: 'bookmark',

  // It's a block-level node
  group: 'block',

  // It's an atom, meaning it's a single, indivisible unit that you can't type inside
  atom: true,

  // Defines the attributes (data) the node holds
  addAttributes() {
    return {
      href: {
        default: null,
      },
    };
  },

  // How to parse this node from pasted HTML
  parseHTML() {
    return [
      {
        tag: 'div[data-bookmark]',
      },
    ];
  },

  // How to render this node to HTML for saving
  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(HTMLAttributes, { 'data-bookmark': '' })];
  },

  // This is the key part: it tells Tiptap to use our React component to render the node
  addNodeView() {
    return ReactNodeViewRenderer(BookmarkNodeView);
  },

  // Adds a command that we can call from our toolbar to insert a bookmark
  addCommands() {
    return {
      setBookmark: (options) => ({ commands }) => {
        return commands.insertContent({
          type: this.name,
          attrs: options,
        });
      },
    };
  },
});