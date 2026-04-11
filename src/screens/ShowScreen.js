import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React, {useContext} from 'react'
import {EvilIcons} from '@expo/vector-icons'

import { Context } from '../context/BlogContext'

const ShowScreen = ({navigation}) => {
    const {state} = useContext(Context)
    const {blogPosts} = state

    const post = blogPosts.find(i => i.id === navigation.getParam('id'))

  return (
    <View style={styles.containerStyle}>
      <Text style={styles.titleStyle}>{post.title}</Text>
      <Text>{post.content}</Text>
    </View>
  )
}

ShowScreen.navigationOptions = ({navigation}) => {
  return {
    headerRight: () =>
      <TouchableOpacity onPress={() => navigation.navigate("Edit", {
        id: navigation.getParam('id')
      })}>
        <EvilIcons name="pencil" size={24} />
      </TouchableOpacity>
    
  };
};

export default ShowScreen

const styles = StyleSheet.create({
  titleStyle: {
    marginBottom: 10
  },
  containerStyle: {
    padding: 10,
    paddingTop: 5
  }
})