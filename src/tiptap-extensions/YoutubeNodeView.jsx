import React from 'react';
import { NodeViewWrapper } from '@tiptap/react';
import UrlInputNodeView from './UrlInputNodeView.jsx'; // Use .jsx for clarity

const YoutubeEmbed = ({ src }) => {
  // Logic to convert youtube.com/watch?v=... to the embed format
  const videoId = src.match(/(?:https?:\/\/)?(?:www\.)?(?:youtube\.com|youtu\.be)\/(?:watch\?v=)?(.+)/)?.[1];
  const embedUrl = `https://www.youtube.com/embed/${videoId}`;
  
  if (!videoId) {
    return <p style={{color: 'red'}}>Invalid YouTube URL</p>;
  }

  return (
    <div data-youtube-video>
      <iframe
        src={embedUrl}
        width="100%"
        style={{ aspectRatio: '16/9', height: 'auto', borderRadius: '8px' }}
        frameBorder="0"
        allowFullScreen
      ></iframe>
    </div>
  );
};

const YoutubeNodeView = (props) => {
  const { src } = props.node.attrs;

  return (
    <NodeViewWrapper>
      {src ? <YoutubeEmbed src={src} /> : <UrlInputNodeView {...props} />}
    </NodeViewWrapper>
  );
};

export default YoutubeNodeView;