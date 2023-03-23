import React, { Component } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import { Colors } from '../constants/Colors';

export default class About extends Component {
    render() {
        return (
            <View style={styles.mainview} >
                <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 20, marginTop: 10 }}>
                    <TouchableOpacity onPress={() => this.props.navigation.goBack()}>
                        <Icon name="arrow-back" size={30} color={Colors.white} style={{ marginTop: 2 }} />
                    </TouchableOpacity>
                    <Text style={styles.toptext}>
                        About
                    </Text>
                </View>
                <ScrollView contentContainerStyle={{ paddingVertical: 20, marginHorizontal: 30 }} keyboardShouldPersistTaps={'always'} showsVerticalScrollIndicator={false}>
                    <View style={{ marginTop: 15, marginLeft: 10, fontSize: 14, marginRight: 5 }}>
                        <Text style={{ color: Colors.white, fontWeight: 'bold' }}>
                            What is SocialCryptic?
                        </Text>
                        <Text style={{ color: Colors.white, marginTop: 10, }}>
                            SocialCryptic is a mobile app-based social media platform which in return provide rewards for interaction.For every minute you spend on SocialCryptic, you are earning rewards. Basically, a contest would be created of a particular time duration and the most interacted users(i.e. spend time and like count) who joined the contest will be rewarded in digital currency.
                        </Text>
                    </View>

                    <View style={{ marginTop: 15, marginLeft: 10, fontSize: 14, marginRight: 5 }}>
                        <Text style={{ color: Colors.white, fontWeight: 'bold' }}>
                            Functionality
                        </Text>
                        <Text style={{ color: Colors.white, marginTop: 10, }}>
                            * A User-Friendly, Responsive Interface{'\n'}
                            * Fast loading time{'\n'}
                            * Strong data protection{'\n'}
                            * Excellent user support{'\n'}
                            * Add stronger security{'\n'}
                            * Push Notifications{'\n'}
                            * Search User and Follow them{'\n'}
                            * Upload and Like Post{'\n'}

                        </Text>
                    </View>

                    <View style={{ marginTop: 15, marginLeft: 10, fontSize: 14, marginRight: 5 }}>
                        <Text style={{ color: Colors.white, fontWeight: 'bold' }}>
                            Goals
                        </Text>
                        <Text style={{ color: Colors.white, marginTop: 10, }}>
                            The SocialCryptic family believes in action, progress and growth.The users are our first priority and taking that in consideration we made user's time precious. Our mission is to get better and better and do everything possible to expand human potential.
                        </Text>
                    </View>

                    <View style={{ marginTop: 15, marginLeft: 10, fontSize: 14, marginRight: 5 }}>
                        <Text style={{ color: Colors.white, fontWeight: 'bold' }}>
                            Scope
                        </Text>
                        <Text style={{ color: Colors.white, marginTop: 10, }}>
                            We are moving into a digital world, moreover people don’t have time because they are too much busy in their work and spent a little or fair amount of time on social media but they do not get something back, so why not use social media and their valuable time and convert them in digital currency. In the era of digital world, people are very attracted such concepts and in a decade or around mostly payments will be done digitally only.
                        </Text>
                    </View>

                    <View style={{ marginTop: 15, marginLeft: 10, fontSize: 14, marginRight: 5 }}>
                        <Text style={{ color: Colors.white, fontWeight: 'bold' }}>
                            Future Work
                        </Text>
                        <Text style={{ color: Colors.white, marginTop: 10, }}>
                            * Add Functionality{'\n'}
                            * Enhance the user experience{'\n'}
                            * Improve UI{'\n'}
                            * Update the app on a regular basis{'\n'}
                            * Add stronger security
                        </Text>
                    </View>

                    <View style={{ marginTop: 15, marginLeft: 10, fontSize: 14, marginRight: 5 }}>
                        <Text style={{ color: Colors.white, fontWeight: 'bold' }}>
                            Team - DAPS Squad
                        </Text>
                        <Text style={{ color: Colors.white, marginTop: 10, }}>
                            * Dev Desai - Leader and Backend Developer{'\n'}
                            * Ayush Prajapati - Co-Leader and Frontend Developer{'\n'}
                            * Parth Brahmbhatt- Frontend Developer and UI/UX Designer{'\n'}
                            * Shrey Patel - Frontend Developer and Paper Work Manager{'\n'}
                        </Text>
                    </View>
                </ScrollView>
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
        marginLeft: 20,
        fontSize: 28,
        color: Colors.white,
        fontWeight: 'bold'
    },
});