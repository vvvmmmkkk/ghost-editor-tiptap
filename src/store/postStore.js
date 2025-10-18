import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// Load initial state from localStorage or use a default if it doesn't exist
const getInitialState = () => {
  const storedState = localStorage.getItem('post-storage');
  if (storedState) {
    try {
      const parsedState = JSON.parse(storedState).state;
      // Ensure posts is an array
      if (Array.isArray(parsedState.posts)) {
        return parsedState;
      }
    } catch (e) {
      console.error("Error parsing stored state:", e);
    }
  }
  // This is the default state if nothing is in localStorage or if it's malformed
  return {
    posts: [
      {
        id: "1",
        title: "Welcome to your new blog!",
        content: "<h2>Getting Started</h2><p>This is your first post. You can edit it or delete it. Start writing your own masterpiece!</p>",
        featuredImage: ""
      }
    ]
  };
};

export const usePostStore = create(
  persist(
    (set, get) => ({
      ...getInitialState(),

      addPost: (post) => set((state) => ({ posts: [post, ...state.posts] })),

      updatePost: (updatedPost) => set((state) => ({
        posts: state.posts.map((post) =>
          post.id === updatedPost.id ? { ...post, ...updatedPost } : post
        ),
      })),

      deletePost: (id) => set((state) => ({
        posts: state.posts.filter((post) => post.id !== id),
      })),
      
      getPostById: (id) => {
          return get().posts.find(post => post.id === id);
      }
    }),
    {
      name: 'post-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);