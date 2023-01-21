import React, { Component } from 'react';
import { Text, StyleSheet } from 'react-native';
import { Colors } from './Colors';

class Home extends Component {

    render() {
        return (
            <Text style={styles.text}>
                Hello World
            </Text>
        );
    }
}

const styles = StyleSheet.create({
    text: {
        fontSize: 20,
        fontWeight: 'bold',
        color:Colors.black
    },
});

export default Home;