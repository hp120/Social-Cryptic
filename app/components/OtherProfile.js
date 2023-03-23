import React, { Component } from 'react';
import { View, StyleSheet, Text, Image, FlatList, TouchableOpacity, Alert } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import firestore from '@react-native-firebase/firestore';
import messaging from '@react-native-firebase/messaging';
import Icon from 'react-native-vector-icons/Ionicons';

import { Colors } from '../constants/Colors';
import { Collection, LoadingComponenet, NotificationTypes, sendNotification, W_height, W_width } from '../constants/global';
import moment from 'moment';

export default class Otheruser extends Component {
    constructor(props) {
        super(props);
        const params = props.route.params;
        this.state = {
            posts: [],
            userid: params?.userid,
            user: null,
            profileImage: null,
            loading: true,
            isFetch: false
        }
    }


    componentDidMount() {
        if (!this.state.userid) {
            Alert.alert("Message", "Something is wrong!");
            return;
        }
        this.loadProfile();
    }

    async loadProfile() {
        let user = await firestore()
            .collection(`${Collection.Users}`)
            .where('userid', '==', this.state.userid)
            .get();
        user = user.docs[0].data();

        let userPosts = [];
        let data = await firestore()
            .collection(`${Collection.Posts}`)
            .where('userid', '==', this.state.userid)
            .get();
        data.forEach((post) => {
            userPosts.push(post.data());
        });
        this.setState({
            isFetch: true,
            posts: userPosts,
            profileImage: user.profileImage ? { uri: user.profileImage } : require('../images/person.png'),
            user,
            loading: false
        });
    }

    follow = async () => {
        await firestore()
            .collection(Collection.Users)
            .doc(this.state.userid + "")
            .update({
                followers: [...this.state.user?.followers, this.props.user.user.userid]
            });

        await firestore()
            .collection(Collection.Users)
            .doc(this.props.user.user.userid + "")
            .update({
                followings: [...this.props.user.user.followings, this.state.userid]
            });

        this.state.user.followers = [...this.state.user?.followers, this.props.user.user.userid];
        this.setState({ user: this.state.user });
        let user = { ...this.props.user.user };
        user.followings = [...this.props.user.user.followings, this.state.userid];
        this.props.actions.updateUser(user);

        if (this.props.route.params.refresh)
            this.props.route.params.refresh(user);

        const notificationDoc = firestore()
            .collection(Collection.Notifications)
            .doc();
        await notificationDoc.set({
            notificationid: notificationDoc.id,
            type: NotificationTypes.user,
            userid: this.state.userid,
            actionid: this.props.user.user.userid,
            actionuser: firestore().collection(Collection.Users).doc(this.props.user.user.userid + ""),
            message: this.props.user.user.username + ' started following you',
            createdAt: moment().valueOf().toString()
        });
        if (this.state.user?.fbtoken) {
            sendNotification({
                to: this.state.user?.fbtoken,
                notification: {
                    title: "SocialCryptic",
                    body: this.props.user.user.username + ' started following you',
                },
                priority: 'High'
            });
        }
    }

    unfollow = async () => {
        await firestore()
            .collection(Collection.Users)
            .doc(this.state.userid + "")
            .update({
                followers: this.state.user?.followers.filter(f => f != this.props.user.user.userid)
            });

        await firestore()
            .collection(Collection.Users)
            .doc(this.props.user.user.userid + "")
            .update({
                followings: this.props.user.user.followings.filter(f => f != this.state.userid)
            });

        this.state.user.followers = this.state.user?.followers.filter(f => f != this.props.user.user.userid);
        this.setState({ user: this.state.user });

        let user = { ...this.props.user.user };
        user.followings = this.props.user.user.followings.filter(f => f != this.state.userid);
        this.props.actions.updateUser(user);

        if (this.props.route.params.refresh)
            this.props.route.params.refresh(user);
    }

    render() {
        return (
            <View style={styles.mainview}>
                <LinearGradient
                    colors={['#0E001D', '#4EC3E0']}
                    style={styles.container}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 20, marginTop: 10 }}>
                        <TouchableOpacity onPress={() => this.props.navigation.goBack()}>
                            <Icon name="arrow-back" size={30} color={Colors.white} style={{ marginTop: 2 }} />
                        </TouchableOpacity>
                        <Text style={styles.toptext}>
                            {this.state.user?.username}
                        </Text>
                    </View>
                    <Image style={styles.profileimage} source={this.state.profileImage}></Image>
                    <Text style={styles.nametext}>
                        {this.state.user?.name}
                    </Text>
                    <Text style={styles.biotext}>
                        {this.state.user?.bio}
                    </Text>

                    {this.state.user ?
                        this.state.user?.followers && this.state.user?.followers?.some(x => x == this.props.user.user.userid) ?
                            <TouchableOpacity style={styles.enterinactive} onPress={this.unfollow}>
                                <Text style={[styles.entertext, { fontWeight: '700' }]}>
                                    Unfollow
                                </Text>
                            </TouchableOpacity>
                            :
                            <TouchableOpacity style={styles.enter} onPress={this.follow}>
                                <Text style={styles.entertext}>
                                    Follow
                                </Text>
                            </TouchableOpacity>
                        :
                        null
                    }

                    <View style={styles.count}>
                        <View style={{ alignItems: 'center', flex: 1 }}>
                            <Text style={styles.countlable}>
                                Posts
                            </Text>
                            <Text style={styles.countText}>
                                {this.state.posts.length}
                            </Text>
                        </View>

                        <View style={{ alignItems: 'center', flex: 1 }}>
                            <Text style={styles.countlable}>
                                Followers
                            </Text>
                            <Text style={styles.countText}>
                                {this.state.user?.followers.length ?? 0}
                            </Text>
                        </View>

                        <View style={{ alignItems: 'center', flex: 1 }}>
                            <Text style={styles.countlable}>
                                Following
                            </Text>
                            <Text style={styles.countText}>
                                {this.state.user?.followings.length ?? 0}
                            </Text>
                        </View>
                    </View>
                </LinearGradient>
                {this.state.isFetch ?
                    this.state.user?.followers && this.state.user?.followers?.some(x => x == this.props.user.user.userid) ?
                        <FlatList
                            data={this.state.posts}
                            renderItem={({ item, index }) => {
                                return (
                                    <View>
                                        <Image style={styles.postimage}
                                            source={{ uri: item.image }}>
                                        </Image>
                                        <View style={styles.likeCountWrap}>
                                            <Text style={styles.likeCount}>♥  {item?.likes?.length ?? 0}</Text>
                                        </View>
                                    </View>
                                )
                            }}
                            numColumns={2}
                            columnWrapperStyle={{ justifyContent: 'space-evenly' }}
                            style={{ width: '100%' }}
                            keyExtractor={(item, index) => index.toString()}
                            showsVerticalScrollIndicator={false}
                            ListEmptyComponent={<View style={{ height: 200, justifyContent: 'center' }}><Text style={styles.emptytext}>No post available!</Text></View>}
                        />
                        :
                        <View style={{ height: 200, justifyContent: 'center' }}><Text style={styles.emptytext}>Follow to see {this.state.user?.username}'s posts!</Text></View>
                    :
                    <View style={{ height: 200, justifyContent: 'center' }}><Text style={styles.emptytext}>Loading...</Text></View>
                }
                <LoadingComponenet loading={this.state.loading} />
            </View>
        )
    }
}
const styles = StyleSheet.create({
    mainview: {
        flex: 1,
        height: W_height,
        backgroundColor: Colors.primary
    },
    image: {
        width: '100%',
        height: '100%',
    },
    container: {
        height: 391,
        width: W_width,
        opacity: 0.9,
        borderBottomLeftRadius: 48,
        borderBottomRightRadius: 48,
    },
    toptext: {
        fontSize: 28,
        marginLeft: 13,
        color: Colors.white,
        fontWeight: 'bold',
    },
    profileimage: {
        height: 86,
        width: 86,
        marginTop: 20,
        borderRadius: 40,
        alignSelf: 'center'
    },
    nametext: {
        textAlign: "center",
        fontSize: 26,
        fontWeight: 'bold',
        color: Colors.white,
        marginTop: 6,
    },
    emailtext: {
        textAlign: "center",
        fontSize: 13,
        color: Colors.white,
        marginTop: 6,
    },
    biotext: {
        fontSize: 17,
        textAlign: "center",
        marginTop: 5,
        marginBottom: 20,
        marginHorizontal: 40,
        color: Colors.text
    },
    count: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        marginTop: 15
    },
    countlable: {
        textAlign: 'center',
        color: Colors.white,
        fontSize: 14,
    },
    countText: {
        textAlign: 'center',
        color: Colors.white,
        fontWeight: 'bold',
        fontSize: 30,
    },
    emptytext: {
        textAlign: 'center',
        color: Colors.white,
        fontSize: 19
    },
    postsview: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        width: '100%'
    },
    postimage: {
        height: 150,
        width: 150,
        borderRadius: 20,
        marginTop: 20,
    },
    likeCountWrap: { position: 'absolute', backgroundColor: 'rgba(0,0,0,0.6)', borderRadius: 12, height: 30, paddingHorizontal: 8, bottom: 10, left: 10, alignItems: 'center', justifyContent: 'center' },
    likeCount: {
        fontSize: 13,
        marginLeft: 2,
        fontWeight: '700',
        color: Colors.white,
    },
    enter: {
        backgroundColor: Colors.button,
        height: 40,
        width: W_width - 100,
        alignSelf: 'center',
        borderRadius: 10,
        justifyContent: 'center'
    },
    enterinactive: {
        borderColor: Colors.button,
        borderWidth: 1,
        height: 40,
        width: W_width - 100,
        alignSelf: 'center',
        borderRadius: 10,
        justifyContent: 'center'
    },
    entertext: {
        textAlign: 'center',
        color: Colors.white,
        fontSize: 16
    },
})