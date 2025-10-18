import { Node, mergeAttributes } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';
import YoutubeNodeView from './YoutubeNodeView.jsx';

export default Node.create({
  name: 'youtube', // This must match the node name used in commands
  group: 'block',
  atom: true,

  addAttributes() {
    return {
      src: { default: null },
      width: { default: '100%' },
      height: { default: 315 },
    };
  },

  parseHTML() {
    return [{ tag: 'div[data-youtube-video]' }];
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(HTMLAttributes, { 'data-youtube-video': '' })];
  },

  addNodeView() {
    return ReactNodeViewRenderer(YoutubeNodeView);
  },

  addCommands() {
    return {
      setYoutubeVideo: (options) => ({ commands }) => {
        // This command name must match the one called from the button
        return commands.insertContent({
          type: this.name,
          attrs: options,
        });
      },
    };
  },
});