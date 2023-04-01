import React, { Component } from 'react';
import { View, StyleSheet, Text, Image, FlatList, TouchableOpacity, Alert } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import * as ImagePicker from 'react-native-image-picker';
import Modal from 'react-native-modalbox';
import Icon from 'react-native-vector-icons/Ionicons';
import FIcon from 'react-native-vector-icons/Feather';
import firestore from '@react-native-firebase/firestore';
import moment from 'moment';

import { Colors } from '../constants/Colors';
import { checkPermission, cloudinaryApiKey, cloudinaryApiUrl, cloudinaryCloudName, Collection, LoadingComponenet, sendNotification, W_height, W_width } from '../constants/global';

export default class Home extends Component {
	constructor(props) {
		super(props);
		const params = props.route.params;
		this.state = {
			posts: [],
			userid: props.isFromMenu ? props.user.user.userid : params?.userid,
			user: null,
			isLoginUser: props.isFromMenu ? true : params?.userid == props.user.user.userid,
			profileImage: null,
			totalLikes: 0,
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

		this.props.actions.updateUser(user);

		let likesDocs = await firestore()
			.collection(`${Collection.Posts}`)
			.where('likes', 'array-contains', this.state.userid)
			.countFromServer()
			.get();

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
			totalLikes: likesDocs?.data?.()?.count ?? 0,
			profileImage: user.profileImage ? { uri: user.profileImage } : require('../images/person.png'),
			user,
			loading: false
		});
	}

	async getWinnerUser() {
		let userLikes = [];
		const usersDoc = await firestore()
			.collection(`${Collection.Users}`)
			.get();

		for (let index = 0; index < usersDoc.docs.length; index++) {
			const userDoc = usersDoc.docs[index];
			const user = userDoc.data();
			let likesDocs = await firestore()
				.collection(`${Collection.Posts}`)
				.where('likes', 'array-contains', user.userid)
				.countFromServer()
				.get();
			userLikes.push({
				userid: user.userid,
				username: user.username,
				name: user.name,
				fbtoken: user.fbtoken,
				totalLikes: likesDocs.data().count,
			});
		}
		const winnerUsers = userLikes.sort((a, b) => b.totalLikes - a.totalLikes).filter(u => u.totalLikes > 0).slice(0, 10);
		let winnerUserList = '';
		winnerUsers.map((user, index) => {
			winnerUserList = winnerUserList + (index + 1) + ":- " + user.name + " (" + user.username + ") -> " + user.totalLikes + " likes" + "\n";
		});
		this.refs.settings.close();
		Alert.alert(
			"Winner names",
			winnerUserList,
			[
				{
					text: 'Notify all!',
					onPress: async () => {
						for (let index = 0; index < winnerUsers.length; index++) {
							const user = winnerUsers[index];
							if (user.fbtoken) {
								await sendNotification({
									to: user.fbtoken,
									notification: {
										title: "Congratulations! ",
										body: 'You are in the top 10 winners list in ScocialCryptic compilation.',
									},
									priority: 'High'
								});
							}
						}
					}
				},
				{
					text: 'Ok!',
					onPress: () => {
						Alert.alert(
							'Claim Rewards',
							'Claim your rewards by clicking "Claim" and your rewards will be in your wallet within 24 hours!',
							[
							  {text: 'Claim'}
							],
							{ 
								cancelable: true 
							  }
							);
					}
				},
			],
			{ cancelable: false }
		);
	}

	refresh = () => {
		this.loadProfile();
	}

	onAccountClick = () => {
		this.refs.settings.close();
		this.props.navigation.navigate('Account', { refresh: this.refresh });
	}

	onHelpClick = () => {
		this.refs.settings.close();
		this.props.navigation.navigate('Help');
	}

	onAboutClick = () => {
		this.refs.settings.close();
		this.props.navigation.navigate('About');
	}

	onLogoutClick = () => {
		this.refs.settings.close();
		Alert.alert(
			"Log out",
			"Are your sure? Do you want to log out?",
			[
				{
					text: "No",
				},
				{
					text: "Yes",
					onPress: this.logout
				},
			],
			{ cancelable: false }
		);
	}

	logout = async () => {
		await firestore()
			.collection(Collection.Users)
			.doc(this.props.user.user.userid + "")
			.update({
				fbtoken: null
			});
		this.props.actions.userLogout();
	}

	UNSAFE_componentWillReceiveProps(props) {
		if ((props.route.params?.userid && props.route.params?.userid != this.state.userid) || (props.isFromMenu == true && this.state.userid != props.user.user.userid)) {
			this.setState({
				posts: [],
				userid: props.isFromMenu ? props.user.user.userid : props.route.params.userid,
				user: null,
				isLoginUser: props.isFromMenu ? true : props.route.params.userid == props.user.user.userid,
				isFetch: false
			}, () => {
				this.loadProfile();
			});
		}
	}

	async uploadImage(formdata) {
		const response = await fetch(`${cloudinaryApiUrl}v1_1/${cloudinaryCloudName}/image/upload`, {
			method: 'POST',
			body: formdata
		});
		if (response.status >= 200 && response.status < 300) {
			const rsp = await response.json();
			await firestore()
				.collection(Collection.Users)
				.doc(this.props.user.user.userid + "")
				.update({
					profileImage: rsp.secure_url
				});

			this.setState({ profileImage: { uri: rsp.secure_url }, loading: false });
			let user = { ...this.props.user.user };
			user.profileImage = rsp.secure_url;
			this.props.actions.updateUser(user);
		} else {
			Alert.alert("Message", "Image Upload Error");
		}
	}

	onUploadImage = async () => {
		let isGranted = await checkPermission();
		if (!isGranted) return;
		let response = await ImagePicker.launchImageLibrary({
			mediaType: 'photo',
			includeExtra: true,
			quality: 1,
		});
		if (response.didCancel || response.errorCode || response.errorMessage)
			return;
		const image = response?.assets?.[0];
		const fileName = this.props.user.user.userid + '_' + moment().valueOf().toString();
		this.setState({ loading: true });
		let formdata = new FormData();
		formdata.append('upload_preset', 'mfjn1lae');
		formdata.append('public_id', fileName);
		formdata.append('api_key', cloudinaryApiKey);
		formdata.append('file', { uri: image.uri, name: fileName, type: 'image/jpeg' });
		this.uploadImage(formdata);
	}

	renderSettings() {
		return (
			<View style={{ flex: 1, alignItems: 'flex-start', width: '100%', paddingHorizontal: 20, paddingVertical: 10 }}>
				<TouchableOpacity style={{ height: 50, width: '100%', flexDirection: 'row', alignItems: 'center' }} onPress={this.onAccountClick}>
					<Icon name={'md-person-circle-outline'} size={26} color={Colors.white} style={{ marginRight: 10, marginLeft: 2, marginTop: 2, alignSelf: 'center' }} />
					<Text style={styles.modelMainText}>Account</Text>
				</TouchableOpacity>
				<TouchableOpacity style={{ height: 50, width: '100%', flexDirection: 'row', alignItems: 'center' }} onPress={this.onHelpClick}>
					<Icon name={'md-help-circle-outline'} size={28} color={Colors.white} style={{ marginRight: 10, marginLeft: 4, alignSelf: 'center' }} />
					<Text style={styles.modelMainText}>Help</Text>
				</TouchableOpacity>
				<TouchableOpacity style={{ height: 50, width: '100%', flexDirection: 'row', alignItems: 'center' }} onPress={this.onAboutClick}>
					<Icon name={'md-information-circle-outline'} size={26} color={Colors.white} style={{ marginRight: 10, marginLeft: 4, alignSelf: 'center' }} />
					<Text style={styles.modelMainText}>About</Text>
				</TouchableOpacity>
				<TouchableOpacity style={{ height: 50, width: '100%', flexDirection: 'row', alignItems: 'center' }} onPress={this.onLogoutClick}>
					<Icon name={'log-out-outline'} size={26} color={Colors.white} style={{ marginRight: 10, marginLeft: 4, alignSelf: 'center' }} />
					<Text style={styles.modelMainText}>Log out</Text>
				</TouchableOpacity>
			</View>
		);
	}

	openSettings = () => {
		this.refs.settings.open();
		// // Uncomment the following line if you want to get winner user.
		// this.getWinnerUser();
	}

	render() {
		return (
			<View style={styles.mainview}>
				<LinearGradient
					colors={['#0E001D', '#4EC3E0']}
					style={styles.container}
					start={{ x: 0, y: 0 }}
					end={{ x: 1, y: 1 }}>
					<View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
						<Text style={styles.toptext}>
							{this.state.isLoginUser ? "My Profile" : "Profile"}
						</Text>
						<TouchableOpacity onPress={this.openSettings}>
							<Icon name={'md-settings-outline'} size={30} color={Colors.white} style={{ marginRight: 10, marginTop: 4 }} />
						</TouchableOpacity>
					</View>
					{this.state.isLoginUser ?
						<TouchableOpacity style={{ alignSelf: 'center', marginBottom: 15 }} onPress={this.onUploadImage}>
							<Image source={this.state.profileImage} style={styles.profileimage} resizeMode="cover" />
							<View style={{ position: 'absolute', bottom: -2, right: -2, height: 30, width: 30, backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 12, borderWidth: 2.5, borderColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center' }}>
								<FIcon name={'camera'} color={Colors.white} size={13} />
							</View>
						</TouchableOpacity>
						:
						<Image style={styles.profileimage} source={this.state.profileImage} ></Image>
					}
					<Text style={styles.nametext}>
						{this.state.user?.name}
					</Text>
					<Text style={styles.emailtext}>
						{this.state.user?.username}
					</Text>
					<Text style={styles.biotext}>
						{this.state.user?.bio}
					</Text>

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

						<View style={{ alignItems: 'center', flex: 1 }}>
							<Text style={styles.countlable}>
								Likes
							</Text>
							<Text style={styles.countText}>
								{this.state.totalLikes ?? 0}
							</Text>
						</View>
					</View>
				</LinearGradient>
				{this.state.isFetch ?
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
					<View style={{ height: 200, justifyContent: 'center' }}><Text style={styles.emptytext}>Loading...</Text></View>
				}
				<Modal
					style={styles.model}
					backdropPressToClose
					backButtonClose={true}
					position={"top"}
					entry={'top'}
					ref={"settings"}
					swipeToClose={false}
				>
					{this.renderSettings()}
				</Modal>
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
		marginTop: 10,
		color: Colors.white,
		fontWeight: 'bold'
	},
	profileimage: {
		height: 86,
		width: 86,
		marginTop: 40,
		borderRadius: 40,
		alignSelf: 'center'
	},
	nametext: {
		textAlign: "center",
		fontSize: 26,
		fontWeight: 'bold',
		color: Colors.white,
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
		marginHorizontal: 40,
		color: Colors.text
	},
	count: {
		flexDirection: 'row',
		alignItems: 'center',
		width: '100%',
		marginTop: 20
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
	model: {
		height: 225,
		width: W_width / 1.7,
		backgroundColor: "rgba(26, 113, 147, 0.97)",
		alignItems: "center",
		borderRadius: 13,
		borderColor: "rgba(0, 0, 0, 0.25)",
		justifyContent: "center",
		alignContent: 'center',
		alignSelf: 'flex-end',
		top: 20,
		right: 105,
		zIndex: 10000000
	},
	modelContainer: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		padding: 20
	},
	modelMainText: {
		fontSize: 19,
		color: '#fff',
		lineHeight: 25,
	},
})