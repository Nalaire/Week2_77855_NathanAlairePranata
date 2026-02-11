import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

const App = () => (
  <ScrollView style={styles.container}>
    <View style={styles.imageWrapper}>
      <Image style={styles.image} source={require('../assets/images/0.jpg')} />
    </View>
    <Text style={styles.text}>
      Domenic Hahn
      {'\n'}
      00000080900
    </Text>

    <View style={styles.imageWrapper}>
      <Image style={styles.image} source={require('../assets/images/1.jpg')} />
    </View>
    <Text style={styles.text}>
      Gilbert Harper
      {'\n'}
      00000080901
    </Text>

    <View style={styles.imageWrapper}>
      <Image style={styles.image} source={require('../assets/images/2.jpg')} />
    </View>
    <Text style={styles.text}>
      Mitchel Bruce
      {'\n'}
      mitchelbruce@example.com
    </Text>

    <View style={styles.imageWrapper}>
      <Image style={styles.image} source={require('../assets/images/3.jpg')} />
    </View>
    <Text style={styles.text}>
      Carlo Hensley
      {'\n'}
      carlohensley@example.com
    </Text>

    <View style={styles.imageWrapper}>
      <Image style={styles.image} source={require('../assets/images/4.jpg')} />
    </View>
    <Text style={styles.text}>
      Elliot Evans
      {'\n'}
      elliotevans@example.com
    </Text>
  </ScrollView>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  text: {
    fontSize: 18,
    padding: 10,
    textAlign: 'center',
  },
  image: {
    width: 200,
    height: 200,
  },
  imageWrapper: {
    alignItems: 'center',
  }
});

export default App;
