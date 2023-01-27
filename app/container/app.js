import React, { Component } from 'react';
import { Provider } from 'react-redux';
import configureStore from '../store';
import SocialCryptic from './SocialCryptic';
import 'react-native-gesture-handler';

export default class App extends Component {
    constructor() {
        super();
        this.state = {
            isLoading: true,
            store: configureStore(() => this.splashTimeoutFunction()),
        };
    }

    splashTimeoutFunction() {
        setTimeout(() => {
            this.setState({ isLoading: false });
        }, 10);
    }

    render() {
        if (!this.state.isLoading) {
            return (
                <Provider store={this.state.store}>
                    <SocialCryptic />
                </Provider>
            );
        } else {
            return null;
        }
    }
}