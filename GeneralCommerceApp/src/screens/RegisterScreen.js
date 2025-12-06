import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, StatusBar } from 'react-native';
import axios from 'axios';

const RegisterScreen = ({ navigation }) => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleRegister = async () => {
        if (!username || !email || !password) {
            Alert.alert('خطأ', 'الرجاء إدخال جميع الحقول المطلوبة.');
            return;
        }

        try {
            // Replace with your actual backend URL when deployed
            const response = await axios.post('http://localhost:4000/api/auth/register', {
                username,
                email,
                password,
            });

            if (response.data.message === 'success') {
                Alert.alert('نجاح', 'تم إنشاء حسابك بنجاح. يمكنك الآن تسجيل الدخول.');
                navigation.navigate('Login');
            } else {
                Alert.alert('خطأ', 'حدث خطأ ما. الرجاء المحاولة مرة أخرى.');
            }
        } catch (error) {
            console.error(error);
            Alert.alert('خطأ في الاتصال', 'لا يمكن الاتصال بالخادم. الرجاء التحقق من اتصالك بالإنترنت.');
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <Text style={styles.title}>إنشاء حساب جديد</Text>
            <TextInput
                style={styles.input}
                placeholder="اسم المستخدم"
                placeholderTextColor="#A9A9A9"
                value={username}
                onChangeText={setUsername}
                textAlign="right"
            />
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
            <TouchableOpacity style={styles.button} onPress={handleRegister}>
                <Text style={styles.buttonText}>إنشاء حساب</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.linkText}>لديك حساب بالفعل؟ تسجيل الدخول</Text>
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

export default RegisterScreen;
