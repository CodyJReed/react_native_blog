import createDataContext from "./createDataContext";

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_POST":
      return {
        ...state,
        blogPosts: [
          ...state.blogPosts,
          {
            id: Math.floor(Math.random() * 99999),
            title: action.payload.title,
            content: action.payload.content
          },
        ],
      };
    case "DELETE_POST":
      return {
        ...state,
        blogPosts: state.blogPosts.filter((post) => post.id !== action.payload),
      };
    default:
      return state;
  }
};

const addBlogPost = (dispatch) => {
  return (title, content, cb) => {
    dispatch({ type: "ADD_POST", payload: {title, content} });
    cb()
  };
};

const deleteBlogPost = (dispatch) => {
  return (id) => {
    dispatch({ type: "DELETE_POST", payload: id });
  };
};

export const { Context, Provider } = createDataContext(
  reducer,
  {
    addBlogPost,
    deleteBlogPost,
  },
  {
    blogPosts: [],
  },
);
