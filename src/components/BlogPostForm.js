import { StyleSheet, Text, View, TextInput, Button } from "react-native";
import React, { useState } from "react";

const BlogPostForm = ({
  onSubmit,
  initialValues = {
    title: "",
    content: "",
  },
}) => {
  const [title, setTitle] = useState(initialValues.title);
  const [content, setContent] = useState(initialValues.content);

  return (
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
      <Button title="Save Blog Post" onPress={() => onSubmit(title, content)} />
    </View>
  );
};

export default BlogPostForm;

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
