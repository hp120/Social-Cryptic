import React, { Component } from 'react';
import { View, Image, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Keyboard, KeyboardAvoidingView, Linking } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import Icon from 'react-native-vector-icons/Feather';
import base64 from 'react-native-base64';
import { Colors } from '../constants/Colors';
import { Collection, LoadingComponenet, W_width } from '../constants/global';
import firestore from '@react-native-firebase/firestore';

export default class Contest extends Component {
    constructor(props) {
        super(props);
        this.state = {
            cryptoAddress: props.user?.user?.cryptoAddress ? base64.decode(props.user?.user?.cryptoAddress) : '',
            isCryptoSaved: props.user?.user?.cryptoAddress != null && props.user?.user?.cryptoAddress != undefined && props.user?.user?.cryptoAddress != '',
            loading: false,
            isChange: false
        }
    }

    saveCryptoAddress = async () => {
        Keyboard.dismiss();
        if (this.state.cryptoAddress.trim() == '') {
            Alert.alert("Message", "Enter crypto address");
            return;
        }
        this.setState({ loading: true }, async () => {
            await firestore()
                .collection(Collection.Users)
                .doc(this.props.user.user.userid + "")
                .update({
                    cryptoAddress: base64.encode(this.state.cryptoAddress.trim())
                });

            let user = { ...this.props.user.user };
            user.cryptoAddress = base64.encode(this.state.cryptoAddress.trim());
            this.props.actions.updateUser(user);
            this.setState({ isCryptoSaved: true, isChange: false, loading: false });
            Alert.alert("Success!", "Crypto address saved successfully!");
        });
    }

    render() {
        return (
            <KeyboardAvoidingView behavior='padding' keyboardVerticalOffset={-300} style={{ flex: 1 }}>
                <ScrollView style={styles.mainview} keyboardShouldPersistTaps={'always'} showsVerticalScrollIndicator={false}>

                    <Text style={styles.toptext}>
                        Contest
                    </Text>

                    <View style={styles.contestview}>
                        <Image style={styles.contestimage}
                            source={require('../images/contest.png')}>
                        </Image>
                    </View>
                    {!this.state.isCryptoSaved || this.state.isChange ?
                        <View style={styles.containerview}>
                            <TextInput
                                placeholder="Enter your Crypto Address"
                                placeholderTextColor={Colors.white}
                                maxLength={42}
                                value={this.state.cryptoAddress}
                                onChangeText={(value) => this.setState({ cryptoAddress: value })}
                                style={styles.input}>
                            </TextInput>

                            {this.state.isChange ?
                                <TouchableOpacity style={styles.enter} onPress={this.saveCryptoAddress}>
                                    <Text style={styles.entertext}>
                                        Change
                                    </Text>
                                </TouchableOpacity>
                                :
                                <TouchableOpacity style={styles.enter} onPress={this.saveCryptoAddress}>
                                    <Text style={styles.entertext}>
                                        Enter
                                    </Text>
                                </TouchableOpacity>
                            }
                        </View>
                        :
                        <View style={styles.containerview}>
                            <View>
                                <Text style={styles.cryptoText}>
                                    {this.state.cryptoAddress}
                                </Text>
                            </View>

                            <TouchableOpacity style={styles.change} onPress={() => this.setState({ isChange: true })}>
                                <Text style={styles.changetext}>
                                    Tap to change
                                </Text>
                            </TouchableOpacity>
                        </View>
                    }
                    <View style={{ flexDirection: 'row', marginTop: 10, justifyContent: 'center' }}>
                        <Icon name={'info'} size={19} color={Colors.button} style={{ marginRight: 2 }} />
                        <Text onPress={() => { Linking.openURL('https://morioh.com/p/d75211fd5908') }} style={{ color: Colors.white, fontSize: 16 }}>How can you get your crypto address?</Text>
                    </View>
                    <View style={{ justifyContent: 'center', flexDirection: 'row', marginTop: 5 }}>
                        <Text style={{ fontSize: 12, color: Colors.white, }}>
                            Click above text to get Step-by-Step guide
                        </Text>
                    </View>

                </ScrollView>
                <LoadingComponenet loading={this.state.loading} />
            </KeyboardAvoidingView>
        )
    }
}
const styles = StyleSheet.create({
    mainview: {
        flex: 1,
        backgroundColor: Colors.primary,
    },
    toptext: {
        fontSize: 30,
        marginTop: 10,
        marginLeft: 10,
        fontWeight: 'bold',
        color: Colors.white
    },
    cryptoText: {
        fontSize: 15,
        fontWeight: 'bold',
        color: Colors.white,
        marginHorizontal: 5,
    },
    contestview: {
        marginTop: 20,
        alignItems: 'center',
        width: W_width
    },
    contestimage: {
        height: 190,
        width: W_width - 60
    },
    containerview: {
        alignSelf: "center",
        backgroundColor: Colors.container,
        paddingVertical: 20,
        width: W_width - 60,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        opacity: 0.7,
        alignItems: 'center',
        justifyContent: 'center'
    },
    input: {
        height: 50,
        width: W_width - 100,
        backgroundColor: Colors.input,
        borderRadius: 15,
        fontSize: 16,
        color: Colors.white,
        textAlign: 'center',
        borderColor: Colors.border,
        borderWidth: 2,
        marginTop: 10,
    },
    enter: {
        backgroundColor: Colors.border,
        height: 40,
        width: 80,
        borderRadius: 10,
        marginTop: 20,
        justifyContent: 'center'
    },
    entertext: {
        textAlign: 'center',
        color: Colors.white
    },
    change: {
        height: 40,
        borderRadius: 10,
        marginTop: 10,
        justifyContent: 'center'
    },
    changetext: {
        textAlign: 'center',
        color: Colors.white,
        fontSize: 13,
        fontStyle: 'italic',
        textDecorationLine: 'underline'
    }
})