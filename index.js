/**
 * @format
 */

import React from 'react';
import { AppRegistry } from 'react-native';
import App from './app/container/app';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
