import React, { Component } from 'react';
import { View, Image, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, ImageBackground, Alert, Keyboard } from 'react-native';
import firestore from '@react-native-firebase/firestore';

import { Colors } from '../../constants/Colors';
import { Collection } from '../../constants/global';

export default class Login extends Component {
    state = {
        username: '',
        password: '',
        usernameError: '',
        usernameFocus: false,
        passwordError: '',
        passwordFocus: false,
        isValid: false,
    };

    onLoginClick = () => {
        Keyboard.dismiss();
        let isValid = true;

        var username = this.state.username;
        var password = this.state.password;

        if (!username) {
            this.setState({ usernameError: 'Please enter the Username.' });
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
            this.onLogin(username, password);
        }
    };

    async onLogin(username, password) {
        let users = await firestore()
            .collection(Collection.Users)
            .where('username', '==', username)
            .where('password', '==', password)
            .get();
        if (!users.empty) {
            let user = users.docs[0].data();
            this.props.actions.userLoginSuccess(user);
        } else {
            Alert.alert("Message", "Invalid username or password!");
        }
    }

    render() {
        return (
            <ImageBackground
                source={require('../../images/Login.png')}
                style={{ width: '100%', height: '100%' }}>
                <ScrollView
                    contentContainerStyle={styles.mainview}
                    keyboardShouldPersistTaps="always">
                    <View>
                        <Text style={styles.maintext}>LOGIN</Text>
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
                            placeholder="Password"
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
                        Don't have an account?{' '}
                        <Text
                            style={styles.redirectext}
                            onPress={() => this.props.navigation.navigate('SignUp')}>
                            Signup
                        </Text>
                    </Text>

                    <TouchableOpacity onPress={this.onLoginClick}>
                        <View style={styles.touchableview}>
                            <Text style={styles.touchabletext}>LOGIN</Text>
                        </View>
                    </TouchableOpacity>
                </ScrollView>
            </ImageBackground>
        );
    }
}
const styles = StyleSheet.create({
    mainview: {
        flexGrow: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 40,
    },
    input: {
        height: 40,
        width: '80%',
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
        marginBottom: 10,
        fontSize: 16,
        borderRadius: 15,
        backgroundColor: Colors.input,
        borderWidth: 2,
        borderColor: Colors.input,
        marginTop: 25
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
        marginTop: 40,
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
        marginBottom: 10,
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