import createDataContext from "./createDataContext";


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

const addBlogPost = (dispatch) => {
  return () => {
    dispatch({type: 'ADD_POST'}) 
  } 
}

  

export const {Context, Provider} = createDataContext(reducer, {
  addBlogPost
}, {
  blogPosts: []
});
