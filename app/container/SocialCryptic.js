import React, { Component } from 'react';
import Permissions from 'react-native-permissions';

// Binding
import { connect } from 'react-redux';
import { Map } from 'immutable';
import { bindActionCreators } from 'redux';


import NavRoot from './NavRoot';
import OnBoardMain from './OnBoardMain';
import Splash from './Splash';

import * as userActions from '../actions/userActions';
const actions = [
    userActions
];

class SocalCryptic extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isLoading: true,
            isLoggedIn: props.user.isLoggedIn
        }
    }

    componentDidMount() {
        Permissions.request(Permissions.PERMISSIONS.ANDROID.POST_NOTIFICATIONS);
        setTimeout(() => {
            this.setState({ isLoading: false });
        }, 2200);
    }

    UNSAFE_componentWillReceiveProps(props) {
        if (this.state.isLoggedIn != props.user.isLoggedIn) {
            this.setState({ isLoggedIn: props.user.isLoggedIn });
        }
    }

    render() {
        if (!this.state.isLoading) {
            if (this.state.isLoggedIn) {
                return (<NavRoot {...this.state} {...this.props} />);
            }
            else {
                return (<OnBoardMain {...this.state}  {...this.props} />);
            }
        } else {
            return (<Splash {...this.state}  {...this.props} />);
        }
    }
}

//Binding
function mapStateToProps(state) {
    return { ...state }
}
function mapDispatchToProps(dispatch) {
    const creators = Map().merge(...actions)
        .filter(value => typeof value === 'function')
        .toObject()
    return { actions: bindActionCreators(creators, dispatch), dispatch }
}

export default connect(mapStateToProps, mapDispatchToProps)(SocalCryptic)