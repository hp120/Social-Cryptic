import React, { Component } from 'react';
import { View, Image, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Iconn from 'react-native-vector-icons/EvilIcons';
import firestore from '@react-native-firebase/firestore';
import messaging from '@react-native-firebase/messaging';
import AIcon from 'react-native-vector-icons/AntDesign';

import { Collection, LoadingComponenet, NotificationTypes, timeSince, W_height, W_width, sendNotification } from '../constants/global';
import { Colors } from '../constants/Colors';
import moment from 'moment';

export default class Home extends Component {
    constructor(props) {
        super(props);
        this.state = {
            posts: [],
            loading: true,
            isFetch: false,
        }
    }

    componentDidMount() {
        this.getPosts(this.props.user.user);
    }

    async getPosts(currentuser) {
        let posts = [];
        if (currentuser.followings.length > 0) {
            const postsDocs = await firestore()
                .collection(Collection.Posts)
                .where('userid', 'in', currentuser.followings)
                .orderBy('createdAt', 'desc')
                .get();
            if (!postsDocs.empty) {
                for (let index = 0; index < postsDocs.docs.length; index++) {
                    const doc = postsDocs.docs[index];
                    const post = doc.data();
                    let userDoc = await post.user.get();
                    const user = userDoc.data();
                    posts.push({
                        ...post,
                        user: user
                    });
                }
            }
        }
        this.setState({ posts, loading: false, isFetch: true });
    }

    refresh = (user) => {
        this.getPosts(user);
    }

    openSearch = () => {
        this.props.navigation.navigate('Search', {
            refresh: this.refresh
        });
    }

    onLikeChange = (post, index, isLiked) => async () => {
        if (isLiked) {
            await firestore()
                .collection(Collection.Posts)
                .doc(post.postid + "")
                .update({
                    likes: [...post.likes, this.props.user.user.userid]
                });
            this.state.posts[index].likes = [...post.likes, this.props.user.user.userid];
        } else {
            let newlikes = [...post.likes].filter(l => l != this.props.user.user.userid);
            await firestore()
                .collection(Collection.Posts)
                .doc(post.postid + "")
                .update({
                    likes: newlikes
                });
            this.state.posts[index].likes = newlikes;
        }
        this.setState({ posts: this.state.posts });
        if (isLiked) {
            const notificationDoc = firestore()
                .collection(Collection.Notifications)
                .doc();
            await notificationDoc.set({
                notificationid: notificationDoc.id,
                type: NotificationTypes.post,
                userid: post.userid,
                postid: post.postid,
                post: firestore().collection(Collection.Posts).doc(post.postid + ""),
                actionid: this.props.user.user.userid,
                actionuser: firestore().collection(Collection.Users).doc(this.props.user.user.userid + ""),
                message: this.props.user.user.username + ' liked your post',
                createdAt: moment().valueOf().toString()
            });
            if (post.user?.fbtoken) {
                sendNotification({
                    to: post.user?.fbtoken,
                    notification: {
                        title: "SocialCryptic",
                        body: this.props.user.user.username + ' liked your post',
                    },
                    priority: 'High'
                });
            }
        }
    }

    openUserProfile = (user) => () => {
        this.props.navigation.navigate('OtherProfile', {
            userid: user.userid,
            refresh: this.refresh
        });
    }

    render() {
        return (
            <View style={styles.mainview}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Image style={styles.imagetop}
                        source={require('../images/home_top.png')}>
                    </Image>
                    <TouchableOpacity onPress={this.openSearch}>
                        <AIcon name={'search1'} size={26} color={Colors.white} style={{ marginRight: 20, marginTop: 12 }} />
                    </TouchableOpacity>
                </View>
                {this.state.isFetch ?
                    <FlatList
                        data={this.state.posts}
                        renderItem={({ item, index }) => {
                            return (
                                <View key={index} style={styles.post}>
                                    <View style={styles.postview}>
                                        <Image style={styles.postimage} source={{ uri: item.image }} resizeMode={'cover'} />
                                    </View>
                                    <View style={styles.containerview}>
                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                            <TouchableOpacity onPress={this.openUserProfile(item)}>
                                                <Image style={styles.profileimage} source={item.user?.profileImage ? { uri: item.user?.profileImage } : require('../images/person.png')} />
                                            </TouchableOpacity>
                                            <View style={{ marginLeft: 12 }}>
                                                <Text style={styles.nametext}>
                                                    {item.user?.username}
                                                </Text>
                                                <Text style={styles.timetext}>
                                                    {timeSince(item.createdAt)}
                                                </Text>
                                            </View>
                                        </View>
                                        <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 20, }}>
                                            {item.likes.some(x => x == this.props.user.user.userid) ?
                                                <TouchableOpacity onPress={this.onLikeChange(item, index, false)}>
                                                    <Icon name="ios-heart" style={styles.likeiconActive} size={30} />
                                                </TouchableOpacity>
                                                :
                                                <TouchableOpacity onPress={this.onLikeChange(item, index, true)}>
                                                    <Icon name="ios-heart-outline" style={styles.likeicon} size={30} />
                                                </TouchableOpacity>
                                            }
                                            <Text style={styles.likeCount}>{item.likes ? item.likes.length : 0}</Text>
                                        </View>
                                    </View>
                                </View>
                            );
                        }}
                        style={{ width: '100%' }}
                        contentContainerStyle={{ alignItems: 'center', paddingBottom: 100 }}
                        keyExtractor={(item, index) => index.toString()}
                        showsVerticalScrollIndicator={false}
                        ListEmptyComponent={<View style={{ height: W_height - 200, justifyContent: 'center' }}><Text style={styles.emptytext}>No post available!{'\n'}Search & follow friends to see their posts.</Text></View>}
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
    imagetop: {
        resizeMode: 'contain',
        marginLeft: 20,
        height: 40,
        width: 90,
        marginTop: 20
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
    post: {
        width: W_width - 60
    },
    postview: {
        alignItems: 'center',
    },
    postimage: {
        height: 333,
        width: '100%',
        marginTop: 20,
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
    },
    containerview: {
        alignSelf: "center",
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: Colors.container,
        height: 72,
        width: '100%',
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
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
        color: Colors.white
    },
    likeiconActive: {
        color: Colors.red
    },
    commenticon: {
        position: 'absolute',
        color: Colors.white,
    },
    profileimage: {
        height: 50,
        width: 50,
        alignSelf: 'center',
        marginLeft: 10,
        borderRadius: 40
    },
    nametext: {
        fontSize: 17,
        fontWeight: '700',
        color: Colors.white,
    },
    timetext: {
        fontSize: 12,
        color: Colors.white,
    },
    likeCount: {
        fontSize: 17,
        marginLeft: 5,
        fontWeight: '700',
        color: Colors.white,
        marginBottom: 3
    },
    input: {
        height: 50,
        width: W_width / 1.8,
        backgroundColor: Colors.input,
        borderRadius: 15,
        fontSize: 15,
        color: Colors.white,
        paddingHorizontal: 16,
        borderColor: Colors.border,
        borderWidth: 1,
        marginTop: 10,
        marginRight: 20,
    },
    emptytext: {
        textAlign: 'center',
        color: Colors.white,
        fontSize: 19
    },
})