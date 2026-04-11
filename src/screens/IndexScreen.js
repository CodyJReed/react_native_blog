import { FlatList, StyleSheet, Text, View, Button } from "react-native";
import React, { useContext } from "react";
import {Feather} from  '@expo/vector-icons'

import { Context } from "../context/BlogContext";

const IndexScreen = () => {
  const { state, addBlogPost } = useContext(Context);

  const { blogPosts } = state;

  return (
    <View>
      <Button title="Add Post" onPress={addBlogPost} />
      <FlatList
        data={blogPosts}
        keyExtractor={(post) => post.title}
        renderItem={({ item }) => (
          <View style={styles.rowStyle}>
            <Text style={styles.titleStyle}>{item.title}</Text>
            <Feather name="trash" style={styles.iconStyle}/>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  rowStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 20,
    paddingHorizontal: 10,
    borderTopWidth: 1,
    borderColor: 'gray'
  },
  titleStyle: {
    fontSize: 18
  },
  iconStyle: {
    fontSize: 24
  }
});

export default IndexScreen;


