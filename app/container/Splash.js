import React, { Component } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { Colors } from '../constants/Colors';

export default class Splash extends Component {
    render() {
        return (
            <View style={styles.container}>
                <Image source={require('../images/logo.png')} resizeMode={'contain'} style={styles.logo} />
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.primary
    },
    logo: {
        height: 267,
        width: 188
    }
});