import React from 'react';
import { Dimensions, Platform, PixelRatio, Alert, View } from 'react-native';
import Permissions from 'react-native-permissions';
import SpinKit from 'react-native-spinkit';
import { Colors } from './Colors';

export const Collection = {
    Users: 'Users',
    Posts: 'Posts',
    Notifications: 'Notifications',
}

export const W_height = Dimensions.get('window').height;
export const W_width = Dimensions.get('window').width;
export const W_sheight = Dimensions.get('screen').height;
export const W_swidth = Dimensions.get('screen').width;

export const cloudinaryCloudName = 'dx89rcbap';
export const cloudinaryApiUrl = 'https://api.cloudinary.com/';
export const cloudinaryApiKey = '641786843731638';

export const HelpEmail = 'socialcryptichelp@gmail.com';

export const fontFamily = {
    HalantBold: 'Halant-Bold',
    HalantLight: 'Halant-Light',
    HalantMedium: 'Halant-Medium',
    HalantRegular: 'Halant-Regular',
    HalantSemiBold: 'Halant-SemiBold',
}

export const checkPermission = async () => {
    try {
        let permission = null;
        if (Platform.OS == 'android') {
            permission = Permissions.PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE;
            if (Platform.Version > 28) {
                permission = Permissions.PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE;
            }
            if (Platform.Version > 32) {
                permission = Permissions.PERMISSIONS.ANDROID.READ_MEDIA_IMAGES;
            }
        } else {
            permission = Permissions.PERMISSIONS.IOS.PHOTO_LIBRARY;
        }
        let permissionRes = await Permissions.check(permission);
        if (permissionRes == Permissions.RESULTS.BLOCKED || permissionRes == Permissions.RESULTS.DENIED || permissionRes == Permissions.RESULTS.UNAVAILABLE) {
            if (Platform.OS == 'ios' && permissionRes == Permissions.RESULTS.BLOCKED) {
                Alert.alert(
                    `"SocialCryptic" Would Like to Access Your Media`,
                    "",
                    [
                        {
                            text: "Don't Allow",
                        },
                        {
                            text: "Allow",
                            onPress: async () => await Permissions.openSettings()
                        }
                    ],
                    { cancelable: false }
                );
                return false;
            }
            let permissionReq = await Permissions.request(permission);
            if (Platform.OS == 'android' && permissionReq == Permissions.RESULTS.BLOCKED) {
                Alert.alert(
                    `"SocialCryptic" Would Like to Access Your Media`,
                    "",
                    [
                        {
                            text: "Don't Allow",
                        },
                        {
                            text: "Allow",
                            onPress: async () => await Permissions.openSettings()
                        }
                    ],
                    { cancelable: false }
                );
                return false;
            }
        }
        return true;
    } catch (error) {
        return true;
    }
}

export const LoadingComponenet = (props) => {
    if (props.loading)
        return (
            <View style={{ position: 'absolute', alignSelf: 'center', top: (W_height / 2) - 100, height: 100, zIndex: 10000, width: 100, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.5)' }}>
                <SpinKit type='Circle' color={Colors.white} isVisible={true} size={50} />
            </View>
        )
    else
        return null;
}

export const NotificationTypes = {
    user: 'user',
    post: 'post',
}

export const timeSince = (date) => {
    var seconds = Math.floor((new Date() - date) / 1000);
    var intervalType;

    var interval = Math.floor(seconds / 31536000);
    if (interval >= 1) {
        intervalType = 'year';
    } else {
        interval = Math.floor(seconds / 2592000);
        if (interval >= 1) {
            intervalType = 'month';
        } else {
            interval = Math.floor(seconds / 86400);
            if (interval >= 1) {
                if (interval % 7 == 0) {
                    interval = Math.round(interval / 7);
                    intervalType = 'week';
                }
                else {
                    intervalType = 'day';
                }
            } else {
                interval = Math.floor(seconds / 3600);
                if (interval >= 1) {
                    intervalType = "hour";
                } else {
                    interval = Math.floor(seconds / 60);
                    if (interval >= 1) {
                        intervalType = "minute";
                    } else {
                        interval = seconds;
                        intervalType = "second";
                    }
                }
            }
        }
    }
    if (interval < 0) {
        interval = 0;
    }
    if (interval > 1 || interval === 0) {
        intervalType += 's';
    }
    return interval + ' ' + intervalType + ' ago';
}

export const fbserverKey = 'AAAAXLWTUBs:APA91bFtChr-vpzzyrXK3OgFBMIZvDM7AC95df4wMdfWsGdYwnZB0ae5xDjeCknWAiY4UMdx0HUy1GEAFHBbodLVRyE6sw6Kzo4q3IEyJ8XVa7ByMRKoMoY0AfK560a_dCq3YmiakARJ';
export const sendNotification = async (payload) => {
    await fetch("https://fcm.googleapis.com/fcm/send", {
        method: 'POST',
        headers: {
            "Content-Type": "application/json",
            "Authorization": "key=" + fbserverKey
        },
        body: JSON.stringify(payload)
    });
}