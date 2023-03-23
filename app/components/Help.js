import React, { Component } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Linking } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import { Colors } from '../constants/Colors';
import { HelpEmail } from '../constants/global';

export default class Help extends Component {
    render() {
        return (
            <View style={styles.mainview}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 20, marginTop: 10 }}>
                    <TouchableOpacity onPress={() => this.props.navigation.goBack()}>
                        <Icon name="arrow-back" size={30} color={Colors.white} style={{ marginTop: 2 }} />
                    </TouchableOpacity>
                    <Text style={styles.toptext}>
                        Help Request
                    </Text>
                </View>

                <View style={{ marginVertical: 30, marginHorizontal: 30 }}>
                    <Text style={styles.description}>
                        If you are experiencing any kind of problem or issue during the usage of the application, kindly submit a mail request with appropriate attachments. Priority will be given to requesters that submit well-structured, actionable, and complete information.
                    </Text>
                    <Text style={{ textAlign: 'center', marginTop: 60, color: Colors.white }}>Click below to submit request</Text>
                    <TouchableOpacity style={styles.touchable}
                        onPress={() => Linking.openURL('mailto:' + HelpEmail)}>
                        <Text style={styles.touchabletext}>
                            Help Request
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    mainview: {
        flex: 1,
        backgroundColor: Colors.primary,
    },
    toptext: {
        fontSize: 28,
        marginLeft: 13,
        color: Colors.white,
        fontWeight: 'bold',
    },
    description: {
        fontSize: 16,
        color: Colors.white,
        textAlign: 'justify',
        lineHeight: 23
    },
    text: {
        color: Colors.white,
        textAlign: 'left',
        fontSize: 14,
        marginLeft: 5
    },
    touchable: {
        backgroundColor: Colors.button,
        height: 40,
        width: 120,
        marginTop: 20,
        borderRadius: 10,
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
    },
    touchabletext: {
        textAlign: 'center',
        color: Colors.white,
        fontSize: 15,
        fontWeight: 'bold',
    },
})