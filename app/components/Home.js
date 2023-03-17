import React, { Component } from 'react';
import { View, Image, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '../constants/Colors';
import Icon from 'react-native-vector-icons/Ionicons/';
import Iconn from 'react-native-vector-icons/EvilIcons';

export default class Home extends Component {
    render() {
        return (
            <ScrollView style={styles.mainview}>

                <Image style={styles.imagetop}
                    source={require('../images/home_top.png')}>
                </Image>
                <Text style={styles.hellotext}>
                    Hello
                </Text>
                <Text style={styles.usertext}>
                    Enola!
                </Text>

                {/* post1 */}
                <View style={styles.postview}>
                    <Image style={styles.postimage}
                        source={require('../images/post1.jpg')}>
                    </Image>
                </View>

                <View style={styles.containerview}>
                    <Image style={styles.profileimage}
                        source={require('../images/profile1.jpg')}>
                    </Image>
                    <Text style={styles.nametext}>
                        Ben den Engelsen{"\n"}
                        32m ago
                    </Text>
                    <View style={{ flex: 1, marginRight: 5 }}>
                        <View style={styles.likeview}>
                            <Icon name="ios-heart-outline" style={styles.likeicon} size={30} />
                        </View>
                        <View style={styles.commentview}>
                            <Iconn name="comment" style={styles.commenticon} size={30} />
                        </View>
                    </View>
                </View>

                {/* post2 */}
                <View style={styles.postview}>
                    <Image style={styles.postimage}
                        source={require('../images/post2.jpg')}>
                    </Image>
                </View>

                <View style={styles.containerview}>
                    <Image style={styles.profileimage}
                        source={require('../images/profile2.jpg')}>
                    </Image>
                    <Text style={styles.nametext}>
                        Brooks Leibee{"\n"}
                        45m ago
                    </Text>
                    <View style={{ flex: 1, marginRight: 5 }}>
                        <View style={styles.likeview}>
                            <Icon name="ios-heart-outline" style={styles.likeicon} size={30} />
                        </View>
                        <View style={styles.commentview}>
                            <Iconn name="comment" style={styles.commenticon} size={30} />
                        </View>
                    </View>
                </View>

                {/* post3 */}
                <View style={styles.postview}>
                    <Image style={styles.postimage}
                        source={require('../images/post3.jpg')}>
                    </Image>
                </View>

                <View style={styles.containerview}>
                    <Image style={styles.profileimage}
                        source={require('../images/profile3.jpg')}>
                    </Image>
                    <Text style={styles.nametext}>
                        Ayo Ogunseinde{"\n"}
                        1h ago
                    </Text>
                    <View style={{ flex: 1, marginRight: 5 }}>
                        <View style={styles.likeview}>
                            <Icon name="ios-heart-outline" style={styles.likeicon} size={30} />
                        </View>
                        <View style={styles.commentview}>
                            <Iconn name="comment" style={styles.commenticon} size={30} />
                        </View>
                    </View>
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
    imagetop: {
        resizeMode: 'contain',
        height: 40,
        width: 90,
    },
    hellotext: {
        fontSize: 20,
        marginTop: 3,
        marginLeft: 25,
        color: Colors.white
    },
    usertext: {
        fontSize: 20,
        marginLeft: 55,
        color: Colors.white
    },
    postview: {
        alignItems: 'center',
    },
    postimage: {
        height: 333,
        width: "85%",
        marginTop: 20,
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
    },
    containerview: {
        alignSelf: "center",
        flexDirection: 'row',
        backgroundColor: Colors.container,
        height: 72,
        width: "85%",
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        opacity: 0.7,

    },
    container: {
        height: 72,
        width: "85%",
    },
    likeview: {
        flexDirection: 'row',
        flex: 1,
        justifyContent: 'flex-end',
    },
    commentview: {
        flexDirection: 'row',
        flex: 1,
        justifyContent: 'flex-end',
    },
    likeicon: {
        position: 'absolute',
        color: Colors.white,
    },
    commenticon: {
        position: 'absolute',
        color: Colors.white,
    },
    profileimage: {
        height: 57,
        width: 57,
        alignSelf: 'center',
        marginLeft: 10,
        borderRadius: 40
    },
    nametext: {
        marginTop: 17,
        marginLeft: 10,
        color: Colors.white,
    },
})