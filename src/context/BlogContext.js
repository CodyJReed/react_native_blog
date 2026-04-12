import createDataContext from "./createDataContext";
import jsonServer from "../api/jsonServer";

const reducer = (state, action) => {
  switch (action.type) {
    case "GET_POSTS":
      return {
        ...state,
        blogPosts: action.payload,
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

const getBlogPosts = (dispatch) => {
  return async () => {
    const res = await jsonServer.get("/blogposts");

    dispatch({ type: "GET_POSTS", payload: res.data });
  };
};

const addBlogPost = () => {
  return async (title, content, cb) => {
    await jsonServer.post("/blogposts", {
      title,
      content,
    });
    cb && cb();
  };
};

const deleteBlogPost = () => {
  return async (id) => {
    await jsonServer.delete(`/blogposts/${$id}`);

    dispatch({ type: "DELETE_POST", payload: id });
  };
};

const editBlogPost = (dispatch) => {
  return async (id, title, content, cb) => {
    await jsonServer.put(`/blogposts/${id}`, {
      title,
      content,
    });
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
    getBlogPosts,
    addBlogPost,
    deleteBlogPost,
    editBlogPost,
  },
  {
    blogPosts: [],
  },
);
