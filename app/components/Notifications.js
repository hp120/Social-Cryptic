import React, { Component } from 'react';
import { View, Image, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '../constants/Colors';



export default class Home extends Component {
  render() {
    return (
      <ScrollView style={styles.mainview}>
        <Text style={styles.toptext}>
          Notifications
        </Text>
        {/* Like notification */}
        <View style={styles.notificationview}>
          <Image style={styles.profileimage}
            source={require('../../images/profile2.jpg')}>
          </Image>
          <Text style={styles.nametext}>
            Brooks Leibee liked your post
          </Text>
        </View>

        {/* Follow notification */}
        <View style={styles.notificationview}>
          <Image style={styles.profileimage}
            source={require('../../images/post3.jpg')}>
          </Image>
          <Text style={styles.nametext}>
          Lebron_er started following you
          </Text>
        </View>

        {/* Comment notification */}
        <View style={styles.notificationview}>
          <Image style={styles.profileimage}
            source={require('../../images/profile3.jpg')}>
          </Image>
          <Text style={styles.nametext}>
          David_xr commented on your post
          </Text>
        </View>

        {/* Like notification */}
        <View style={styles.notificationview}>
          <Image style={styles.profileimage}
            source={require('../../images/profile2.jpg')}>
          </Image>
          <Text style={styles.nametext}>
            Brooks Leibee liked your post
          </Text>
        </View>

        {/* Follow notification */}
        <View style={styles.notificationview}>
          <Image style={styles.profileimage}
            source={require('../../images/post3.jpg')}>
          </Image>
          <Text style={styles.nametext}>
          Lebron_er started following you
          </Text>
        </View>

        {/* Comment notification */}
        <View style={styles.notificationview}>
          <Image style={styles.profileimage}
            source={require('../../images/profile3.jpg')}>
          </Image>
          <Text style={styles.nametext}>
          David_xr commented on your post
          </Text>
        </View>

        {/* Like notification */}
        <View style={styles.notificationview}>
          <Image style={styles.profileimage}
            source={require('../../images/profile2.jpg')}>
          </Image>
          <Text style={styles.nametext}>
            Brooks Leibee liked your post
          </Text>
        </View>

        {/* Follow notification */}
        <View style={styles.notificationview}>
          <Image style={styles.profileimage}
            source={require('../../images/post3.jpg')}>
          </Image>
          <Text style={styles.nametext}>
          Lebron_er started following you
          </Text>
        </View>

        {/* Comment notification */}
        <View style={styles.notificationview}>
          <Image style={styles.profileimage}
            source={require('../../images/profile3.jpg')}>
          </Image>
          <Text style={styles.nametext}>
          David_xr commented on your post
          </Text>
        </View>

      </ScrollView>
    )
  }
}
const styles = StyleSheet.create({
  mainview: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  toptext: {
    fontSize: 28,
    marginLeft: 13,
    marginTop: 5,
    color: Colors.white,
    fontWeight: 'bold'
  },
  notificationview: {
    backgroundColor: Colors.container,
    marginTop: 30,
    alignSelf: 'center',
    height: 72,
    width: 325,
    borderRadius: 15,
    flexDirection:'row',
    opacity:0.8
  },
  profileimage: {
    height: 55,
    width: 55,
    marginLeft: 10,
    borderRadius: 40,
    alignSelf:'center'
  },
  nametext: {
    color: Colors.white,
    alignSelf:'center',
    marginLeft:10,
    fontSize:14,
  },
})