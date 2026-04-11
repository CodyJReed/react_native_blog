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
            content: action.payload.content,
          },
        ],
      };
    case "DELETE_POST":
      return {
        ...state,
        blogPosts: state.blogPosts.filter((post) => post.id !== action.payload),
      };
    case "EDIT_POST":
      return {
        ...state,
        blogPosts: state.blogPosts.map((i) => {
          return i.id === action.payload.id ? action.payload : i;
        }),
      };
    default:
      return state;
  }
};

const addBlogPost = (dispatch) => {
  return (title, content, cb) => {
    dispatch({ type: "ADD_POST", payload: { title, content } });
    cb && cb();
  };
};

const deleteBlogPost = (dispatch) => {
  return (id) => {
    dispatch({ type: "DELETE_POST", payload: id });
  };
};

const editBlogPost = (dispatch) => {
  return (id, title, content, cb) => {
    dispatch({
      type: "EDIT_POST",
      payload: {
        id,
        title,
        content,
      },
    });
    cb && cb();
  };
};

export const { Context, Provider } = createDataContext(
  reducer,
  {
    addBlogPost,
    deleteBlogPost,
    editBlogPost,
  },
  {
    blogPosts: [],
  },
);
