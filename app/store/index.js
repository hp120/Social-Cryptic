import { compose, applyMiddleware, createStore, combineReducers } from 'redux';
import thunk from 'redux-thunk';
import * as reducers from '../reducers';
import { persistStore, autoRehydrate } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

var createAppStore = compose(applyMiddleware(thunk)(createStore));
const reducer = combineReducers(reducers);

function configureStore(onComplete: ?() => void) {
    const store = autoRehydrate()(createAppStore)(reducer);
    persistStore(store, { storage: AsyncStorage }, onComplete);
    return store;
}

module.exports = configureStore;