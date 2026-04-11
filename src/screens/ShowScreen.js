import { StyleSheet, Text, View } from 'react-native'
import React, {useContext} from 'react'

import { Context } from '../context/BlogContext'

const ShowScreen = ({navigation}) => {
    const {state} = useContext(Context)
    const {blogPosts} = state

    const post = blogPosts.find(i => i.id === navigation.getParam('id'))

  return (
    <View>
      <Text>{post.title}</Text>
    </View>
  )
}

export default ShowScreen

const styles = StyleSheet.create({})