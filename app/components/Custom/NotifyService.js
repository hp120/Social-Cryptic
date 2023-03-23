import PushNotification, { Importance } from 'react-native-push-notification';
import { Colors } from '../../constants/Colors';

const createChannel = () => {
    PushNotification.createChannel(
        {
            channelId: "General_Notification",
            channelName: `General_Notification`,
            channelDescription: "Default channel for notification",
            soundName: "default",
            importance: Importance.HIGH,
            vibrate: true,
        },
        (created) => console.log(`createChannel 'General_Notification' returned '${created}'`) // (optional) callback returns whether the channel was created, false means it already existed.
    );
}

export const localNotification = (title, body, data = {}) => {
    try {
        createChannel();
        PushNotification.localNotification({
            channelId: 'General_Notification',
            largeIcon: 'ic_launcher',
            smallIcon: 'ic_notification',
            bigText: body,
            color: Colors.primary,
            vibrate: true,
            vibration: 300,
            ignoreInForeground: false,
            title: title,
            message: body,
            userInfo: data,
            playSound: true,
            soundName: 'default',
            priority: 'high'
        });
    } catch (error) {
        console.log("error: ", error);
    }
}