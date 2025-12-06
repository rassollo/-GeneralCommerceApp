import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert, ScrollView } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AddProductScreen = ({ navigation }) => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [image, setImage] = useState(null);

    const handleChoosePhoto = () => {
        launchImageLibrary({ noData: true }, (response) => {
            if (response.assets) {
                setImage(response.assets[0]);
            }
        });
    };

    const handleAddProduct = async () => {
        if (!name || !price || !image) {
            Alert.alert('خطأ', 'الرجاء إدخال اسم المنتج وسعره واختيار صورة.');
            return;
        }

        const token = await AsyncStorage.getItem('userToken');
        const formData = new FormData();
        formData.append('name', name);
        formData.append('description', description);
        formData.append('price', price);
        formData.append('image', {
            name: image.fileName,
            type: image.type,
            uri: image.uri,
        });

        try {
            // Replace with your actual backend URL when deployed
            await axios.post('http://localhost:4000/api/products/add', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Authorization': `Bearer ${token}`,
                },
            });

            Alert.alert('نجاح', 'تمت إضافة المنتج بنجاح.');
            navigation.goBack();
        } catch (error) {
            console.error(error);
            Alert.alert('خطأ', 'حدث خطأ أثناء إضافة المنتج.');
        }
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>إضافة منتج جديد</Text>

            <TouchableOpacity style={styles.imagePicker} onPress={handleChoosePhoto}>
                {image ? (
                    <Image source={{ uri: image.uri }} style={styles.productImage} />
                ) : (
                    <Text style={styles.imagePickerText}>اختر صورة للمنتج</Text>
                )}
            </TouchableOpacity>

            <TextInput
                style={styles.input}
                placeholder="اسم المنتج"
                value={name}
                onChangeText={setName}
                textAlign="right"
            />
            <TextInput
                style={[styles.input, { height: 100 }]}
                placeholder="وصف المنتج"
                value={description}
                onChangeText={setDescription}
                multiline
                textAlign="right"
            />
            <TextInput
                style={styles.input}
                placeholder="السعر"
                value={price}
                onChangeText={setPrice}
                keyboardType="numeric"
                textAlign="right"
            />

            <TouchableOpacity style={styles.button} onPress={handleAddProduct}>
                <Text style={styles.buttonText}>إضافة المنتج</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1E1E1E',
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFFFFF',
        textAlign: 'center',
        marginBottom: 20,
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
    imagePicker: {
        width: '100%',
        height: 150,
        backgroundColor: '#333333',
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    imagePickerText: {
        color: '#A9A9A9',
        fontSize: 16,
    },
    productImage: {
        width: '100%',
        height: '100%',
        borderRadius: 10,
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
});

export default AddProductScreen;
