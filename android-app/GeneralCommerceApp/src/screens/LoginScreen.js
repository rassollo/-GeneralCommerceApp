import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, StatusBar } from 'react-native';

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <Image source={{ uri: 'https://via.placeholder.com/150' }} style={styles.logo} />
            <Text style={styles.title}>تسجيل الدخول</Text>
            <TextInput
                style={styles.input}
                placeholder="البريد الإلكتروني"
                placeholderTextColor="#A9A9A9"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                textAlign="right"
            />
            <TextInput
                style={styles.input}
                placeholder="كلمة المرور"
                placeholderTextColor="#A9A9A9"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                textAlign="right"
            />
            <TouchableOpacity style={styles.button} onPress={() => { /* Handle login */ }}>
                <Text style={styles.buttonText}>دخول</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text style={styles.linkText}>ليس لديك حساب؟ إنشاء حساب جديد</Text>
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
