import React, { Component } from 'react';
import { View, StyleSheet, Text, Image, ScrollView } from 'react-native';
import { Colors } from '../constants/Colors';
import LinearGradient from 'react-native-linear-gradient';


export default class Home extends Component {
  render() {
    return (
      <ScrollView style={styles.mainview}>
        <LinearGradient
          colors={['#0E001D', '#4EC3E0']}
          style={styles.container}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}>
          <Text style={styles.toptext}>
            My Profile
          </Text>
          <Image style={styles.profileimage}
            source={require('../../images/profile3.jpg')}>
          </Image>
          <Text style={styles.nametext}>
            James Smith
          </Text>
          <Text style={styles.biotext}>
            I am a new Social Media user{'\n'}
            London, UK

          </Text>

          <View style={styles.count}>
            <Text style={styles.posttext}>
              Posts{'\n'}
              30
            </Text>

            <Text style={styles.followertext}>
              Followers{'\n'}
              500
            </Text>

            <Text style={styles.followingtext}>
              Following{'\n'}
              600
            </Text>
          </View>
        </LinearGradient>

        <View style={styles.postsview}>
          <Image style={styles.postimage}
            source={require('../../images/pic1.jpg')}>
          </Image>
          <Image style={styles.postimage}
            source={require('../../images/pic2.jpg')}>
          </Image>
        </View>

        <View style={styles.postsview}>
          <Image style={styles.postimage}
            source={require('../../images/pic3.jpg')}>
          </Image>
          <Image style={styles.postimage}
            source={require('../../images/pic4.jpg')}>
          </Image>
        </View>

        <View style={styles.postsview}>
          <Image style={styles.postimage}
            source={require('../../images/pic5.jpg')}>
          </Image>
          <Image style={styles.postimage}
            source={require('../../images/pic6.jpg')}>
          </Image>
        </View>

      </ScrollView>
    )
  }
}
const styles = StyleSheet.create({
  mainview: {
    flex: 1,
    backgroundColor: Colors.primary
  },
  image: {
    width: '100%',
    height: '100%',
  },
  container: {
    height: 391,
    width: 360,
    opacity: 0.9,
    borderBottomLeftRadius: 48,
    borderBottomRightRadius: 48,
  },
  toptext: {
    fontSize: 28,
    marginLeft: 13,
    marginTop: 10,
    color: Colors.white,
    fontWeight: 'bold'
  },
  profileimage: {
    height: 86,
    width: 86,
    marginTop: 10,
    borderRadius: 40,
    alignSelf: 'center'
  },
  nametext: {
    textAlign: "center",
    fontSize: 28,
    color: Colors.white,
    marginTop: 10,
  },
  biotext: {
    fontSize: 20,
    textAlign: "center",
    marginTop: 10,
    color: Colors.text
  },
  count: {
    flexDirection: 'row',
  },
  posttext: {
    textAlign: 'center',
    color: Colors.white,
    fontSize: 19,
    marginLeft: 10,
    marginTop: 70
  },
  followertext: {
    textAlign: 'center',
    color: Colors.white,
    fontSize: 19,
    marginLeft: 62,
    marginTop: 70,
  },
  followingtext: {
    textAlign: 'center',
    color: Colors.white,
    fontSize: 19,
    marginLeft: 45,
    marginTop: 70
  },
  postsview: {
    flex: 1,
    flexDirection: 'row',
  },
  postimage: {
    height:150,
    width:150,
    borderRadius:20,
    marginTop:20,
    marginLeft:20
  }
})