import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import Login from '../components/OnBoard/Login';
import SignUp from '../components/OnBoard/SignUp';

//Binding
import { bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import { Map } from 'immutable';
import * as userActions from '../actions/userActions';
const actions = [
    userActions
];

const Stack = createStackNavigator();

class OnBoardMain extends React.Component {
    render() {
        return (
            <NavigationContainer>
                <Stack.Navigator initialRouteName="Login" headerMode="none">
                    <Stack.Screen name="Login" children={(props) => <Login {...props} {...this.props} {...this.state} />} />
                    <Stack.Screen name="SignUp" children={(props) => <SignUp {...props} {...this.props}{...this.state} />} />
                </Stack.Navigator>
            </NavigationContainer>
        );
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
export default connect(mapStateToProps, mapDispatchToProps)(OnBoardMain)