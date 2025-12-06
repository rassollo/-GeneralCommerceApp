import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthLoadingScreen = ({ navigation }) => {
    useEffect(() => {
        const checkToken = async () => {
            const userToken = await AsyncStorage.getItem('userToken');
            navigation.navigate(userToken ? 'ProductList' : 'Login');
        };

        checkToken();
    }, []);

    return (
        <View style={styles.container}>
            <ActivityIndicator size="large" color="#4A90E2" />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#1E1E1E',
    },
});

export default AuthLoadingScreen;
