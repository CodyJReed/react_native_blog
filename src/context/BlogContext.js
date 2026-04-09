import React, { useReducer } from "react";

const BlogContext = React.createContext();

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_POST":
      return {
        ...state,
        blogPosts: [
          ...state.blogPosts,
          { title: `Blog Post #${state.blogPosts.length + 1}` },
        ],
      };
    default:
      return state;
  }
};

export const BlogProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, {
    blogPosts: [],
  });

  return (
    <BlogContext.Provider
      value={{
        data: state.blogPosts,
        dispatch,
      }}
    >
      {children}
    </BlogContext.Provider>
  );
};

export default BlogContext;
