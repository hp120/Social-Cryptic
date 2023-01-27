import React, { Component } from 'react';

// Binding
import { connect } from 'react-redux';
import { Map } from 'immutable';
import { bindActionCreators } from 'redux';

import NavRoot from './NavRoot';
import OnBoardMain from './OnBoardMain';

import * as userActions from '../actions/userActions';
const actions = [
    userActions
];

class SocalCryptic extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isLoggedIn: props.user.isLoggedIn
        }
    }

    UNSAFE_componentWillReceiveProps(props) {
        if (this.state.isLoggedIn != props.user.isLoggedIn) {
            this.setState({ isLoggedIn: props.user.isLoggedIn });
        }
    }

    render() {
        if (this.state.isLoggedIn) {
            return (<NavRoot {...this.state} />);
        }
        else {
            return (<OnBoardMain {...this.state} />);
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