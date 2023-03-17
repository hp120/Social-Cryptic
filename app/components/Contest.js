import React, { Component } from 'react';
import { View, Image, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import { Colors } from '../constants/Colors';

export default class Contest extends Component {

    render() {
        return (
            <ScrollView style={styles.mainview}>

                <Text style={styles.toptext}>
                    Contest
                </Text>

                <View style={styles.contestview}>
                    <Image style={styles.contestimage}
                        source={require('../images/contest.png')}>
                    </Image>
                </View>
                <View style={styles.containerview}>
                    <TextInput
                        placeholder="Enter your Crypto Address"
                        placeholderTextColor={Colors.white}
                        maxLength={42}
                        style={styles.input}>
                    </TextInput>

                    <TextInput
                        placeholder="Enter your Username"
                        placeholderTextColor={Colors.white}
                        maxLength={10}
                        style={styles.input}>
                    </TextInput>

                    <TouchableOpacity style={styles.enter}>
                        <Text style={styles.entertext}>
                            Enter
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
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
    contestview: {
        alignItems: 'center',
    },
    contestimage: {
        marginTop: 20,
        width:'85%',
    },
    containerview: {
        alignSelf: "center",
        backgroundColor: Colors.container,
        height: 190,
        width:'85%',
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        opacity: 0.7,
        alignItems: 'center',
        justifyContent: 'center'
    },
    input: {
        height: 50,
        width: "80%",
        backgroundColor: Colors.input,
        borderRadius: 15,
        fontSize: 14,
        color: Colors.white,
        textAlign: 'center',
        borderColor: Colors.border,
        borderWidth: 2,
        marginTop: 10,
    },
    enter: {
        backgroundColor:Colors.border,
        height:40,
        width:"30%",
        borderRadius:10,
        marginTop:10,
        justifyContent:'center'
    },
    entertext: {
        textAlign:'center',
        color:Colors.white
    }
})