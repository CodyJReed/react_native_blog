import { StyleSheet, Text, View, TextInput } from "react-native";
import React, { useState } from "react";

const CreateScreen = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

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
    </View>
  );
};

export default CreateScreen;

const styles = StyleSheet.create({
  inputStyle: {
    fontSize: 18,
    borderWidth: 1,
    borderColor: "black",
    marginBottom: 15
  },
  labelStyle: {
    fontSize: 20,
    marginBottom: 10,
  },
  containerStyle: {
    paddingHorizontal: 10
  }
});
