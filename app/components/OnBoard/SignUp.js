import React, { Component } from 'react';
import { View, Image, Text, TextInput, StyleSheet, TouchableOpacity, ImageBackground, ScrollView, Alert, Keyboard } from 'react-native';
import firestore from '@react-native-firebase/firestore';

import { Colors } from '../../constants/Colors';
import { Collection } from '../../constants/global';
import moment from 'moment';

export default class Signup extends Component {
    state = {
        username: '',
        email: '',
        password: '',
        usernameError: '',
        usernameFocus: false,
        emailError: '',
        emailFocus: false,
        passwordError: '',
        passwordFocus: false,
        isValid: false,
    };

    onSignUpClick = () => {
        Keyboard.dismiss();
        let isValid = true;
        this.setState({
            usernameError: '',
            emailError: '',
            passwordError: '',
        });

        var username = this.state.username;
        var email = this.state.email;
        var password = this.state.password;

        if (!username) {
            this.setState({ usernameError: 'Please enter the Username.' });
            isValid = false;
        }

        var regex = /^\w+([\.-]?\w+)@\w+([\.-]?\w+)(\.\w{2,3})+$/;
        if (!regex.test(email.trim())) {
            this.setState({ emailError: 'Please enter a valid E-mail.' });
            isValid = false;
        }

        if (!email) {
            this.setState({ emailError: 'Please enter the Email' });
            isValid = false;
        }
        if (password.length < 8) {
            this.setState({
                passwordError: 'Password must be greater 8 or more characters.',
            });
            isValid = false;
        }

        if (!password) {
            this.setState({ passwordError: 'Please enter the Password.' });
            isValid = false;
        }

        if (isValid) {
            this.setState({
                usernameError: '',
                passwordError: '',
            });
            this.onSignUp(username, password, email);
        }
    };


    async onSignUp(username, password, email) {
        try {
            let userRes = await firestore()
                .collection(Collection.Users)
                .get();
            let users = Array.prototype.map.call(userRes.docs, function (item) { return { ...item.data() } });
            if (users.some(x => x.username == username || x.email == email)) {
                Alert.alert("Message", "Username or Email is already registered by another user!");
                return;
            }
            let createUser = firestore()
                .collection(Collection.Users)
                .doc();

            let newUser = {
                userid: createUser.id,
                username,
                email,
                password,
                createdAt: moment().valueOf().toString()
            }
            await createUser.set(newUser);
            Alert.alert(
                "Message",
                "User SignUp Successfully!",
                [
                    {
                        text: "Login",
                        onPress: () => {
                            this.props.navigation.navigate('Login');
                        }
                    }
                ],
                { cancelable: false }
            );
        } catch (error) {
            Alert.alert("Message", "Something Wrong!");
        }
    }

    render() {
        return (
            <ImageBackground
                source={require('../../images/Signup.jpeg')}
                style={{ width: '100%', height: '100%' }}>
                <ScrollView
                    contentContainerStyle={styles.mainview}
                    keyboardShouldPersistTaps="always">
                    <View>
                        <Text style={styles.maintext}>SIGNUP</Text>
                    </View>

                    <View
                        style={[
                            styles.subview,
                            {
                                borderColor: this.state.usernameError
                                    ? Colors.red
                                    : this.state.usernameFocus
                                        ? Colors.border
                                        : Colors.input,
                            },
                        ]}>
                        <Image
                            style={[
                                styles.imageview,
                            ]}
                            source={{
                                uri: 'https://cdn-icons-png.flaticon.com/512/8042/8042420.png',
                            }}></Image>
                        <TextInput
                            style={styles.input}
                            placeholder="Username"
                            placeholderTextColor={Colors.grey}
                            maxLength={10}
                            onChangeText={text =>
                                this.setState({ username: text, usernameError: '' })
                            }
                            onFocus={() => this.setState({ usernameFocus: true })}
                            onBlur={() => this.setState({ usernameFocus: false })}
                        />
                    </View>
                    {this.state.usernameError ? (
                        <Text style={styles.ErrorMessage}>{this.state.usernameError}</Text>
                    ) : null}

                    <View
                        style={[
                            styles.subview,
                            {
                                borderColor: this.state.emailError
                                    ? Colors.red
                                    : this.state.emailFocus
                                        ? Colors.border
                                        : Colors.input,
                            },
                        ]}>
                        <Image
                            style={[
                                styles.imageview,
                            ]}
                            source={{
                                uri: 'https://cdn-icons-png.flaticon.com/512/561/561127.png',
                            }}></Image>
                        <TextInput
                            style={styles.input}
                            placeholder="Email"
                            placeholderTextColor={Colors.grey}
                            keyboardType="email-address"
                            onChangeText={text => this.setState({ email: text, emailError: '' })}
                            onFocus={() => this.setState({ emailFocus: true })}
                            onBlur={() => this.setState({ emailFocus: false })}
                        />
                    </View>
                    {this.state.emailError ? (
                        <Text style={styles.ErrorMessage}>{this.state.emailError}</Text>
                    ) : null}


                    <View
                        style={[
                            styles.subview,
                            {
                                borderColor: this.state.passwordError
                                    ? Colors.red
                                    : this.state.passwordFocus
                                        ? Colors.border
                                        : Colors.input,
                            },
                        ]}>
                        <Image
                            style={[
                                styles.imageview,
                            ]}
                            source={{
                                uri: 'https://cdn-icons-png.flaticon.com/512/747/747305.png',
                            }}></Image>
                        <TextInput
                            style={styles.input}
                            placeholder=" Create Password"
                            placeholderTextColor={Colors.grey}
                            secureTextEntry={true}
                            onChangeText={text =>
                                this.setState({ password: text, passwordError: '' })
                            }
                            value={this.state.password}
                            onFocus={() => this.setState({ passwordFocus: true })}
                            onBlur={() => this.setState({ passwordFocus: false })}
                        />
                    </View>
                    {this.state.passwordError ? (
                        <Text style={styles.ErrorMessage}>{this.state.passwordError}</Text>
                    ) : null}

                    <Text style={styles.text}>
                        Already have an account?{' '}
                        <Text
                            style={styles.redirectext}
                            onPress={() => this.props.navigation.navigate('Login')}>
                            Login
                        </Text>
                    </Text>

                    <TouchableOpacity onPress={this.onSignUpClick}>
                        <View style={styles.touchableview}>
                            <Text style={styles.touchabletext}>SIGNUP</Text>
                        </View>
                    </TouchableOpacity>
                </ScrollView>
            </ImageBackground>
        );
    }
}
const styles = StyleSheet.create({
    mainview: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 60,
    },
    input: {
        height: 40,
        width: '65%',
        marginLeft: 16,
        color: Colors.white,
        fontWeight: 'bold',
        fontSize: 16,
        borderColor: Colors.input,
    },
    subview: {
        flexDirection: 'row',
        alignItems: 'center',
        margin: 15,
        width: '65%',
        marginBottom: 15,
        fontSize: 16,
        borderRadius: 15,
        backgroundColor: Colors.input,
        borderWidth: 2,
        borderColor: Colors.input,
    },

    maintext: {
        color: Colors.white,
        fontSize: 24,
        fontWeight: 'bold',
        alignSelf: 'center',
        marginBottom: 20,
        marginTop: 30,
    },
    subtext: {
        color: Colors.black,
        fontSize: 13,
        marginBottom: 30,
    },
    imageview: {
        height: 20,
        width: 20,
        marginLeft: 20,
        backgroundColor: Colors.input,
        tintColor: Colors.white,
    },
    touchableview: {
        width: '30%',
        height: 50,
        marginTop: 45,
        backgroundColor: Colors.button,
        alignSelf: 'center',
        borderRadius: 15,
        marginBottom: 20,
    },
    touchabletext: {
        margin: 13,
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        color: Colors.white,
    },
    ErrorMessage: {
        color: Colors.red,
        alignSelf: 'center',
        marginHorizontal: 25,
        fontSize: 12,
        marginBottom: 5,
    },
    text: {
        color: Colors.white,
    },
    redirectext: {
        fontSize: 14,
        color: Colors.border,
        fontWeight: 'bold',
    },
});