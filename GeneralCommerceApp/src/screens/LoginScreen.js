import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, StatusBar, Image } from 'react-native';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LoginScreen = ({ navigation }) => {
    const { t, i18n } = useTranslation();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('خطأ', 'الرجاء إدخال البريد الإلكتروني وكلمة المرور.');
            return;
        }

        try {
            // Replace with your actual backend URL when deployed
            const response = await axios.post('http://localhost:4000/api/auth/login', {
                email,
                password,
            });

            if (response.data.token) {
                await AsyncStorage.setItem('userToken', response.data.token);
                Alert.alert('نجاح', 'تم تسجيل دخولك بنجاح.');
                navigation.navigate('ProductList'); // Navigate to the main app screen after login
            } else {
                Alert.alert('خطأ', 'بيانات الاعتماد غير صالحة.');
            }
        } catch (error) {
            console.error(error);
            Alert.alert('خطأ في الاتصال', 'لا يمكن الاتصال بالخادم. الرجاء التحقق من بياناتك أو اتصالك بالإنترنت.');
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <Image source={{ uri: 'https://via.placeholder.com/150' }} style={styles.logo} />
            <Text style={styles.title}>{t('loginTitle')}</Text>
            <TextInput
                style={styles.input}
                placeholder={t('emailPlaceholder')}
                placeholderTextColor="#A9A9A9"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                textAlign="right"
            />
            <TextInput
                style={styles.input}
                placeholder={t('passwordPlaceholder')}
                placeholderTextColor="#A9A9A9"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                textAlign="right"
            />
            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>{t('loginButton')}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text style={styles.linkText}>{t('noAccount')}</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#1E1E1E',
        padding: 20,
    },
    logo: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 40,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 30,
    },
    input: {
        width: '100%',
        height: 50,
        backgroundColor: '#333333',
        borderRadius: 10,
        paddingHorizontal: 15,
        fontSize: 16,
        color: '#FFFFFF',
        marginBottom: 15,
    },
    button: {
        width: '100%',
        height: 50,
        backgroundColor: '#4A90E2',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        marginTop: 10,
    },
    buttonText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    linkText: {
        fontSize: 14,
        color: '#4A90E2',
        marginTop: 20,
    },
});

export default LoginScreen;
