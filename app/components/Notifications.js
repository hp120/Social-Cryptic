import React, { Component } from 'react';
import { View, Image, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import firestore from '@react-native-firebase/firestore';

import { Colors } from '../constants/Colors';
import { Collection, LoadingComponenet, NotificationTypes, timeSince, W_height, W_width } from '../constants/global';

export default class Home extends Component {
    constructor(props) {
        super(props);
        this.state = {
            notifications: [],
            loading: true,
            isFetch: false,
        }
    }

    async componentDidMount() {
        let notifications = [];
        const notificationsDocs = await firestore()
            .collection(Collection.Notifications)
            .where('userid', '==', this.props.user.user.userid)
            .orderBy('createdAt', 'desc')
            .get();
        if (!notificationsDocs.empty) {
            for (let index = 0; index < notificationsDocs.docs.length; index++) {
                const doc = notificationsDocs.docs[index];
                const notification = doc.data();
                let actionuserDoc = notification?.actionuser && await notification?.actionuser.get();
                let postDoc = notification.post && await notification.post.get();
                notifications.push({
                    ...notification,
                    actionuser: actionuserDoc?.data?.() ?? null,
                    post: postDoc?.data?.() ?? null
                });
            }
        }
        this.setState({ notifications, loading: false, isFetch: true });
    }

    openUserProfile = (user) => () => {
        if (user.actionid == this.props.user.user.userid) {
            this.props.navigation.navigate('Profile');
        } else {
            this.props.navigation.navigate('OtherProfile', { userid: user.actionid });
        }
    }

    render() {
        return (
            <View style={styles.mainview}>
                <Text style={styles.toptext}>
                    Notifications
                </Text>

                {this.state.isFetch ?
                    <FlatList
                        data={this.state.notifications}
                        renderItem={({ item, index }) => {
                            if (item.type == NotificationTypes.user) {
                                return (
                                    <View key={index} style={styles.notificationview}>
                                        <TouchableOpacity style={styles.profileimage} onPress={this.openUserProfile(item)}>
                                            <Image style={[styles.profileimage, { marginLeft: 0 }]} source={item.actionuser?.profileImage ? { uri: item.actionuser?.profileImage } : require('../images/person.png')} />
                                        </TouchableOpacity>
                                        <Text style={styles.nametext} numberOfLines={2}>
                                            {item.message}
                                        </Text>
                                    </View>
                                );
                            }
                            else if (item.type == NotificationTypes.post) {
                                return (
                                    <View key={index} style={styles.notificationview}>
                                        <Image style={styles.profileimage} source={{ uri: item.post.image }} />
                                        <Text style={styles.nametext} numberOfLines={2}>
                                            {item.message}
                                        </Text>
                                    </View>
                                );
                            }
                        }}
                        style={{ width: '100%' }}
                        contentContainerStyle={{ alignItems: 'center', paddingTop: 20, paddingBottom: 100 }}
                        keyExtractor={(item, index) => index.toString()}
                        showsVerticalScrollIndicator={false}
                        ListEmptyComponent={<View style={{ height: W_height - 200, justifyContent: 'center' }}><Text style={styles.emptytext}>No notifications available!</Text></View>}
                    />
                    :
                    null
                }

                <LoadingComponenet loading={this.state.loading} />
            </View>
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
        marginTop: 12,
        alignSelf: 'center',
        height: 72,
        width: W_width - 60,
        borderRadius: 15,
        flexDirection: 'row',
    },
    profileimage: {
        height: 50,
        width: 50,
        marginLeft: 20,
        borderRadius: 40,
        alignSelf: 'center'
    },
    nametext: {
        flex: 1,
        color: Colors.white,
        alignSelf: 'center',
        marginLeft: 15,
        fontSize: 16,
    },
    emptytext: {
        textAlign: 'center',
        color: Colors.white,
        fontSize: 19
    },
})