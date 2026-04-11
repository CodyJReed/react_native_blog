import { StyleSheet, Text, View, TextInput, Button } from "react-native";
import React, { useContext, useState } from "react";

import { Context } from "../context/BlogContext";

const EditScreen = ({ navigation }) => {
  const { state } = useContext(Context);
  const { blogPosts } = state;

  const post = blogPosts.find((i) => i.id === navigation.getParam("id"));

  const [title, setTitle] = useState(post.title);
  const [content, setContent] = useState(post.content);

  return (
    <View>
      <Text>Edit Screen - {post.id}</Text>
      <View style={styles.containerStyle}>
        <Text style={styles.labelStyle}>Enter Title:</Text>
        <TextInput
          style={styles.inputStyle}
          value={title}
          onChangeText={(text) => setTitle(text)}
        />
        <Text style={styles.labelStyle}>Enter Content:</Text>
        <TextInput
          style={styles.inputStyle}
          value={content}
          onChangeText={(text) => setContent(text)}
        />
        <Button
          title="Edit Blog Post"
          onPress={() => {
            addBlogPost(title, content, () => navigation.navigate("Index"));
          }}
        />
      </View>
    </View>
  );
};

export default EditScreen;

const styles = StyleSheet.create({
  inputStyle: {
    fontSize: 18,
    borderWidth: 1,
    borderColor: "black",
    marginBottom: 15,
  },
  labelStyle: {
    fontSize: 20,
    marginBottom: 10,
  },
  containerStyle: {
    paddingHorizontal: 10,
  },
});
