import PushNotificationIOS from "@react-native-community/push-notification-ios";
import PushNotification from 'react-native-push-notification';

class NotificationHandler {
	onNotification(notification) {
		if (typeof this._onNotification === 'function') {
			this._onNotification(notification);
		}
		notification.finish(PushNotificationIOS.FetchResult.NoData);
	}

	attachNotification(handler) {
		this._onNotification = handler;
	}
}

const handler = new NotificationHandler();

PushNotification.configure({
	// (required) Called when a remote or local notification is opened or received
	onNotification: handler.onNotification.bind(handler),

	// IOS ONLY (optional): default: all - Permissions to register.
	permissions: {
		alert: true,
		badge: true,
		sound: true,
	},

	// Should the initial notification be popped automatically
	// default: true
	popInitialNotification: true,

	/**
	 * (optional) default: true
	 * - Specified if permissions (ios) and token (android and ios) will requested or not,
	 * - if not, you must call PushNotificationsHandler.requestPermissions() later
	 */
	requestPermissions: true,
});

export default handler;