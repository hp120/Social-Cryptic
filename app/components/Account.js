import React, { Component } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import firestore from '@react-native-firebase/firestore';

import { Colors } from '../constants/Colors';
import { Collection, LoadingComponenet, W_width } from '../constants/global';

export default class Home extends Component {
    constructor(props) {
        super(props);
        this.state = {
            name: props.user.user?.name ?? "",
            username: props.user.user?.username ?? "",
            bio: props.user.user?.bio ?? "",
            loading: false
        }
    }

    save = async () => {
        if (!this.state.name) {
            Alert.alert("Message", "Please enter name");
            return;
        }
        if (!this.state.bio) {
            Alert.alert("Message", "Please enter bio");
            return;
        }
        if (!this.state.username) {
            Alert.alert("Message", "Please enter username");
            return;
        } else {
            if (this.state.username != this.props.user.user.username) {
                const existingUserNameDoc = await firestore()
                    .collection(Collection.Users)
                    .where('username', '==', this.state.username)
                    .countFromServer()
                    .get();
                const count = existingUserNameDoc.data().count;
                if (count > 0) {
                    Alert.alert("Message", "Username already exists!");
                    return;
                }
            }
        }
        this.setState({ loading: true });
        const existingUserDoc = firestore()
            .collection(Collection.Users)
            .doc(this.props.user.user.userid + "");

        await existingUserDoc.update({
            name: this.state.name,
            username: this.state.username,
            bio: this.state.bio,
        });
        Alert.alert("Message", "Profile updated successfully!");
        this.props.route.params?.refresh?.();
        this.setState({ loading: false });
    }

    render() {
        return (
            <ScrollView style={styles.mainview} keyboardShouldPersistTaps={'always'} showsVerticalScrollIndicator={false}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 20, marginTop: 10 }}>
                    <TouchableOpacity onPress={() => this.props.navigation.goBack()}>
                        <Icon name="arrow-back" size={30} color={Colors.white} style={{ marginTop: 2 }} />
                    </TouchableOpacity>
                    <Text style={styles.toptext}>
                        Account
                    </Text>
                </View>
                <View style={styles.textinputview}>
                    <Text style={{ fontSize: 15, color: Colors.text, marginBottom: 7, alignSelf: 'flex-start', marginLeft: 40 }}>Name *</Text>
                    <TextInput
                        placeholder="Name"
                        placeholderTextColor={Colors.text}
                        maxLength={30}
                        value={this.state.name}
                        onChangeText={(value) => this.setState({ name: value })}
                        style={styles.input}>
                    </TextInput>

                    <Text style={{ fontSize: 15, color: Colors.text, marginBottom: 7, alignSelf: 'flex-start', marginLeft: 40 }}>Username *</Text>
                    <TextInput
                        placeholder="Username"
                        placeholderTextColor={Colors.grey}
                        maxLength={20}
                        value={this.state.username}
                        onChangeText={(value) => this.setState({ username: value.toLowerCase().trim() })}
                        style={[styles.input]}>
                    </TextInput>

                    <Text style={{ fontSize: 15, color: Colors.text, marginBottom: 7, alignSelf: 'flex-start', marginLeft: 40 }}>Email (Read only)</Text>
                    <TextInput
                        placeholder="Email"
                        placeholderTextColor={Colors.grey}
                        value={this.props.user.user.email}
                        editable={false}
                        style={styles.input}>
                    </TextInput>

                    <Text style={{ fontSize: 15, color: Colors.text, marginBottom: 7, alignSelf: 'flex-start', marginLeft: 40 }}>Bio *</Text>
                    <TextInput
                        placeholder="Bio"
                        placeholderTextColor={Colors.grey}
                        maxLength={60}
                        multiline
                        numberOfLines={2}
                        textAlignVertical='top'
                        value={this.state.bio}
                        onChangeText={(value) => this.setState({ bio: value })}
                        style={[styles.input, { height: 80 }]}>
                    </TextInput>
                    <TouchableOpacity style={styles.enter} onPress={this.save}>
                        <Text style={styles.entertext}>
                            Save
                        </Text>
                    </TouchableOpacity>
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
    topview: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
    },
    backicon: {
        color: Colors.white,
        marginLeft: 5
    },
    toptext: {
        fontSize: 28,
        marginLeft: 13,
        color: Colors.white,
        fontWeight: 'bold',
    },
    profileimage: {
        height: 100,
        width: 100,
        alignSelf: 'center',
        marginTop: 50,
        borderRadius: 50,
    },
    textinputview: {
        marginTop: 30,
        alignItems: "center",
    },
    input: {
        height: 50,
        width: W_width - 60,
        backgroundColor: Colors.input,
        borderRadius: 15,
        fontSize: 16,
        color: Colors.white,
        fontWeight: '500',
        paddingHorizontal: 16,
        borderColor: Colors.border,
        borderWidth: 1,
        marginBottom: 20
    },
    touchable: {
        backgroundColor: Colors.button,
        width: '30%',
        height: 30,
        borderRadius: 10,
        marginBottom: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    touchabletext: {
        color: Colors.white,
        fontSize: 16
    },
    enter: {
        backgroundColor: Colors.button,
        height: 40,
        width: 80,
        marginTop: 20,
        borderRadius: 10,
        marginRight: 20,
        justifyContent: 'center'
    },
    entertext: {
        textAlign: 'center',
        color: Colors.white,
        fontSize: 16,
    },
})