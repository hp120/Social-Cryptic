import React, { Component } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../constants/Colors';

class Home extends Component {

    onLogout = () => {
        this.props.actions.userLogout();
    }

    render() {
        return (
            <View style={styles.content}>
                <Text style={styles.text}>Welcome {this.props.user.user?.username}</Text>
                <TouchableOpacity onPress={this.onLogout}>
                    <View style={styles.touchableview}>
                        <Text style={styles.touchabletext}>Log out</Text>
                    </View>
                </TouchableOpacity>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        fontSize: 28,
        color: '#000000'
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
});

export default Home;