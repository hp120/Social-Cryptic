import React, { Component } from 'react';
import { View, Image, Text, StyleSheet, ScrollView, TextInput, FlatList, TouchableOpacity } from 'react-native';
import firestore from '@react-native-firebase/firestore';
import Icon from 'react-native-vector-icons/Ionicons';

import { Colors } from '../constants/Colors';
import { Collection, LoadingComponenet, NotificationTypes, sendNotification, W_width } from '../constants/global';
import moment from 'moment';

export default class Home extends Component {
    constructor(props) {
        super(props);
        this.state = {
            searchText: '',
            users: [],
            isSearchText: false,
            loading: false,
        }
    }

    onSearchText = async (e) => {
        let searchText = this.state.searchText.toLowerCase().trim();
        if (searchText === '') return;
        try {
            let usersDocs = await firestore()
                .collection(Collection.Users)
                .where('username', ">=", searchText)
                .where('username', '<', searchText + '\uf8ff')
                .get();
            let users = [];
            usersDocs.forEach(doc => {
                const user = doc.data();
                users.push(user);
            });
            this.setState({ users, isSearchText: true, loading: false });
        } catch (error) {
            console.log("Search error");
            console.log(error);
        }
    }

    openUserProfile = (user) => () => {
        this.props.navigation.navigate('OtherProfile', {
            userid: user.userid,
            refresh: (updatedUser) => {
                this.props.route.params?.refresh?.(updatedUser);
                this.onSearchText({});
            }
        });
    }

    unfollow = (item, index) => async () => {
        await firestore()
            .collection(Collection.Users)
            .doc(item.userid + "")
            .update({
                followers: item.followers.filter(f => f != this.props.user.user.userid)
            });

        await firestore()
            .collection(Collection.Users)
            .doc(this.props.user.user.userid + "")
            .update({
                followings: this.props.user.user.followings.filter(f => f != item.userid)
            });

        this.state.users[index].followers = item.followers.filter(f => f != this.props.user.user.userid);
        this.setState({ users: this.state.users });

        let user = { ...this.props.user.user };
        user.followings = this.props.user.user.followings.filter(f => f != item.userid);
        this.props.actions.updateUser(user);

        if (this.props.route.params.refresh)
            this.props.route.params.refresh(user);
    }

    follow = (item, index) => async () => {
        await firestore()
            .collection(Collection.Users)
            .doc(item.userid + "")
            .update({
                followers: [...item.followers, this.props.user.user.userid]
            });

        await firestore()
            .collection(Collection.Users)
            .doc(this.props.user.user.userid + "")
            .update({
                followings: [...this.props.user.user.followings, item.userid]
            });

        this.state.users[index].followers = [...item.followers, this.props.user.user.userid];
        this.setState({ users: this.state.users });

        let user = { ...this.props.user.user };
        user.followings = [...this.props.user.user.followings, item.userid];
        this.props.actions.updateUser(user);

        if (this.props.route.params.refresh)
            this.props.route.params.refresh(user);

        const notificationDoc = firestore()
            .collection(Collection.Notifications)
            .doc();
        await notificationDoc.set({
            notificationid: notificationDoc.id,
            type: NotificationTypes.user,
            userid: item.userid,
            actionid: this.props.user.user.userid,
            actionuser: firestore().collection(Collection.Users).doc(this.props.user.user.userid + ""),
            message: this.props.user.user.username + ' started following you',
            createdAt: moment().valueOf().toString()
        });
        if (item.fbtoken) {
            sendNotification({
                to: item.fbtoken,
                notification: {
                    title: "SocialCryptic",
                    body: this.props.user.user.username + ' started following you',
                },
                priority: 'High'
            });
        }
    }

    render() {
        return (
            <ScrollView style={styles.mainview} keyboardShouldPersistTaps={'always'} showsVerticalScrollIndicator={false}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 20, marginTop: 10 }}>
                    <TouchableOpacity onPress={() => this.props.navigation.goBack()}>
                        <Icon name="arrow-back" size={30} color={Colors.white} style={{ marginTop: 2 }} />
                    </TouchableOpacity>
                    <Text style={styles.toptext}>
                        Search
                    </Text>
                </View>
                <View style={{ alignItems: 'center' }}>
                    <TextInput
                        placeholder="Type username"
                        placeholderTextColor={Colors.white}
                        maxLength={20}
                        value={this.state.searchText}
                        onChangeText={(value) => this.setState({ searchText: value.toLowerCase().trim() })}
                        onSubmitEditing={this.onSearchText}
                        textContentType={'username'}
                        style={styles.input}>
                    </TextInput>

                    {this.state.isSearchText ?
                        <FlatList
                            data={this.state.users}
                            renderItem={({ item, index }) => {
                                if (item.userid != this.props.user.user.userid)
                                    return (
                                        <View key={index} style={styles.notificationview}>
                                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                                <TouchableOpacity onPress={this.openUserProfile(item)}>
                                                    <Image style={styles.profileimage}
                                                        source={item?.profileImage ? { uri: item?.profileImage } : require('../images/person.png')}>
                                                    </Image>
                                                </TouchableOpacity>
                                                <Text style={styles.nametext}>
                                                    {item?.username}
                                                </Text>
                                            </View>
                                            {item.followers && item.followers?.some(x => x == this.props.user.user.userid) ?
                                                <TouchableOpacity style={styles.enterinactive} onPress={this.unfollow(item, index)}>
                                                    <Text style={[styles.entertext, { fontWeight: '700' }]}>
                                                        Unfollow
                                                    </Text>
                                                </TouchableOpacity>
                                                :
                                                <TouchableOpacity style={styles.enter} onPress={this.follow(item, index)}>
                                                    <Text style={styles.entertext}>
                                                        Follow
                                                    </Text>
                                                </TouchableOpacity>
                                            }
                                        </View>
                                    );
                            }}
                            style={{ width: '100%' }}
                            keyExtractor={(item, index) => index.toString()}
                            showsVerticalScrollIndicator={false}
                            ListEmptyComponent={<View style={{ height: 200, justifyContent: 'center' }}><Text style={styles.emptytext}>No user found!</Text></View>}
                        />
                        :
                        null
                    }
                </View>
                <LoadingComponenet loading={this.state.loading} />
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
        color: Colors.white,
        fontWeight: 'bold',
    },
    notificationview: {
        backgroundColor: Colors.container,
        marginTop: 30,
        alignSelf: 'center',
        height: 80,
        width: W_width - 60,
        borderRadius: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    profileimage: {
        height: 52,
        width: 52,
        marginLeft: 20,
        borderRadius: 40,
        alignSelf: 'center'
    },
    nametext: {
        color: Colors.white,
        alignSelf: 'center',
        marginLeft: 15,
        fontWeight: '700',
        fontSize: 16,
    },
    input: {
        height: 50,
        width: W_width - 60,
        backgroundColor: Colors.input,
        borderRadius: 15,
        fontSize: 15,
        color: Colors.white,
        paddingHorizontal: 16,
        borderColor: Colors.border,
        borderWidth: 1,
        marginTop: 20,
    },
    emptytext: {
        textAlign: 'center',
        color: Colors.white,
        fontSize: 19
    },
    enter: {
        backgroundColor: Colors.button,
        height: 40,
        width: 80,
        borderRadius: 10,
        marginRight: 20,
        justifyContent: 'center'
    },
    enterinactive: {
        borderColor: Colors.button,
        borderWidth: 1,
        height: 40,
        width: 80,
        borderRadius: 10,
        marginRight: 20,
        justifyContent: 'center'
    },
    entertext: {
        textAlign: 'center',
        color: Colors.white,
        fontSize: 14
    },
})