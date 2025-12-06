import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import ProductListScreen from '../screens/ProductListScreen';
import AddProductScreen from '../screens/AddProductScreen';
import AuthLoadingScreen from '../screens/AuthLoadingScreen';

const Stack = createStackNavigator();

const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="AuthLoading" screenOptions={{ headerShown: false }}>
                <Stack.Screen name="AuthLoading" component={AuthLoadingScreen} />
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="Register" component={RegisterScreen} />
                <Stack.Screen name="ProductList" component={ProductListScreen} />
                <Stack.Screen name="AddProduct" component={AddProductScreen} />
                {/* Add other screens here later, e.g., Home, ProductDetails */}
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
