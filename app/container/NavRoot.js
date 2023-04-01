import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import FIcon from 'react-native-vector-icons/Feather';
import AIcon from 'react-native-vector-icons/AntDesign';
import * as ImagePicker from 'react-native-image-picker';
import firestore from '@react-native-firebase/firestore';
import messaging from '@react-native-firebase/messaging';

import Home from '../components/Home';
import Profile from '../components/Profile';
import Notifications from '../components/Notifications';
import Search from '../components/Search';
import Contest from '../components/Contest';
import Account from '../components/Account';
import OtherProfile from '../components/OtherProfile';
import About from '../components/About';
import Help from '../components/Help';

import { localNotification } from '../components/Custom/NotifyService';
import { Colors } from '../constants/Colors';

//Binding
import { bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import { Map } from 'immutable';
import * as userActions from '../actions/userActions';
import { checkPermission, cloudinaryApiKey, cloudinaryApiUrl, cloudinaryCloudName, Collection, LoadingComponenet, W_width } from '../constants/global';
import { Alert, TouchableOpacity } from 'react-native';
import moment from 'moment';
const actions = [
    userActions
];

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

class TabNavigator extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            loading: false
        }
        this.unsubscribe = null;
    }

    componentDidMount() {
        this.registerNotificationsListeners();
    }

    componentWillUnmount() {
        if (this.unsubscribe)
            this.unsubscribe();
    }

    registerNotificationsListeners() {
        try {
            // When the application is in foreground.
            this.unsubscribe = messaging().onMessage(async remoteMessage => {
                const { notification, data } = remoteMessage
                console.log("JSON.stringify:", remoteMessage);
                localNotification(notification?.title, notification?.body, data);
            });
        } catch (error) {
        }
    }

    addPost = async () => {
        let isGranted = await checkPermission();
        if (!isGranted) return;

        let response = await ImagePicker.launchImageLibrary({
            mediaType: 'photo',
            includeExtra: true,
            quality: 1,
        });
        if (response.didCancel || response.errorCode || response.errorMessage)
            return;
        Alert.alert(
            "Confirm to upload a post to your profie.",
            "",
            [
                {
                    text: 'Cancel',
                },
                {
                    text: 'Confirm',
                    onPress: () => {
                        const image = response?.assets?.[0];
                        const fileName = this.props.user.user.userid + '_POST_' + moment().valueOf().toString();
                        this.setState({ loading: true });
                        let formdata = new FormData();
                        formdata.append('upload_preset', 'mfjn1lae');
                        formdata.append('public_id', fileName);
                        formdata.append('api_key', cloudinaryApiKey);
                        formdata.append('file', { uri: image.uri, name: fileName, type: 'image/jpeg' });
                        this.uploadImage(formdata);
                    }
                },
            ],
            { cancelable: false }
        );
    }

    async uploadImage(formdata) {
        const response = await fetch(`${cloudinaryApiUrl}v1_1/${cloudinaryCloudName}/image/upload`, {
            method: 'POST',
            body: formdata
        });
        if (response.status >= 200 && response.status < 300) {
            const rsp = await response.json();

            const postDoc = firestore()
                .collection(Collection.Posts)
                .doc();
            const postDocId = postDoc.id;

            await postDoc.set({
                postid: postDocId,
                userid: this.props.user.user.userid,
                user: firestore().collection(Collection.Users).doc(this.props.user.user.userid + ""),
                likes: [],
                image: rsp.secure_url,
                createdAt: moment().valueOf().toString(),
            });
            Alert.alert(
                "Success",
                "Post created successfully!",
                [
                    {
                        text: 'OK',
                        onPress: () => {
                            this.setState({ loading: false });
                        }
                    }
                ]
            );
        } else {
            Alert.alert("Message", "Post Upload Error!");
        }
    }

    render() {
        return (
            <>
                <Tab.Navigator initialRouteName={'Home'}
                    screenOptions={{
                        headerShown: false,
                        tabBarShowLabel: false,
                        tabBarActiveBackgroundColor: '#0E001D',
                        tabBarInactiveBackgroundColor: '#0E001D',
                        
                        tabBarStyle: {
                            borderTopWidth: 0
                        }
                    }}
                >
                    <Tab.Screen name="Home" children={(props) => <Home {...props} {...this.state}{...this.props} />}
                        options={{
                            tabBarIcon: ({ focused, color, size }) => <AIcon name={'home'} size={25} color={focused ? Colors.border : 'rgba(128, 128, 128, 0.3)'} />,
                        }}
                    />
                    <Tab.Screen name="Cryptic" children={(props) => <Contest {...props} {...this.state} {...this.props} />}
                        options={{
                            tabBarIcon: ({ focused, color, size }) => <FIcon name={'award'} size={25} color={focused ? Colors.border : 'rgba(128, 128, 128, 0.3)'} />,
                            unmountOnBlur: true
                        }}
                    />
                    <Tab.Screen name="AddPost" children={(props) => <Home {...props} {...this.state}{...this.props} />}
                        options={{
                            tabBarIcon: ({ focused, color, size }) => <TouchableOpacity style={{ height: 70, width: 70, borderRadius: 70 / 2, backgroundColor: Colors.white, position: 'absolute', bottom: 10, alignItems: 'center', justifyContent: 'center' }} onPress={this.addPost}><Icon name={'md-add-circle-sharp'} size={75} color={'#4EC3E0'} /></TouchableOpacity>,
                        }}
                    />
                    <Tab.Screen name="Notifications" children={(props) => <Notifications {...props} {...this.state}{...this.props} />}
                        options={{
                            tabBarIcon: ({ focused, color, size }) => <Icon name={'md-notifications-outline'} size={25} color={focused ? Colors.border : 'rgba(128, 128, 128, 0.3)'} />,
                        }}
                    />
                    <Tab.Screen name="Profile" children={(props) => <Profile {...props} {...this.state}{...this.props} isFromMenu />} initialParams={{ userid: this.props.user.user.userid }}
                        options={{
                            tabBarIcon: ({ focused, color, size }) => <Icon name={'md-person-outline'} size={25} color={focused ? Colors.border : 'rgba(128, 128, 128, 0.3)'} />,
                            unmountOnBlur: true
                        }}
                    />
                </Tab.Navigator>
                <LoadingComponenet loading={this.state.loading} />
            </>
        );
    }
}

class NavRoot extends React.Component {
    render() {
        return (
            <NavigationContainer>
                <Stack.Navigator initialRouteName="Tabs" headerMode="none">
                    <Stack.Screen name="Tabs" children={(props) => <TabNavigator {...props} {...this.state} {...this.props} />} />
                    <Stack.Screen name="Search" children={(props) => <Search {...props} {...this.props} {...this.state} />} />
                    <Stack.Screen name="Account" children={(props) => <Account {...props} {...this.props} {...this.state} />} />
                    <Stack.Screen name="OtherProfile" children={(props) => <OtherProfile {...props} {...this.props} {...this.state} />} />
                    <Stack.Screen name="About" children={(props) => <About {...props} {...this.props} {...this.state} />} />
                    <Stack.Screen name="Help" children={(props) => <Help {...props} {...this.props} {...this.state} />} />
                </Stack.Navigator>
            </NavigationContainer>
        );
    }
}

//Binding
function mapStateToProps(state) {
    return { ...state }
}
function mapDispatchToProps(dispatch) {
    const creators = Map().merge(...actions)
        .filter(value => typeof value === 'function')
        .toObject()
    return { actions: bindActionCreators(creators, dispatch), dispatch }
}
export default connect(mapStateToProps, mapDispatchToProps)(NavRoot)