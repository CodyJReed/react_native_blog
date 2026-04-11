import React, { useContext } from "react";

import { Context } from "../context/BlogContext";
import BlogPostForm from "../components/BlogPostForm";

const EditScreen = ({ navigation }) => {
  const { state, editBlogPost } = useContext(Context);
  const { blogPosts } = state;

  const post = blogPosts.find((i) => i.id === navigation.getParam("id"));

  return (
    <BlogPostForm
      initialValues={{
        title: post.title,
        content: post.content,
      }}
      onSubmit={(title, content) => {
        editBlogPost(post.id, title, content, () => navigation.pop());
      }}
    />
  );
};

export default EditScreen;
