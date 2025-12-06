import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import axios from 'axios';

const ProductListScreen = ({ navigation }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                // Replace with your actual backend URL when deployed
                const response = await axios.get('http://localhost:4000/api/products');
                setProducts(response.data.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const renderItem = ({ item }) => (
        <View style={styles.productCard}>
            <Image source={{ uri: item.imageUrl ? `http://localhost:4000/${item.imageUrl.replace(/\\/g, '/')}` : 'https://via.placeholder.com/150' }} style={styles.productImage} />
            <View style={styles.productInfo}>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productPrice}>{item.price} د.إ</Text>
            </View>
        </View>
    );

    if (loading) {
        return <ActivityIndicator size="large" color="#4A90E2" style={{ flex: 1, justifyContent: 'center' }} />;
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={products}
                renderItem={renderItem}
                keyExtractor={item => item.id.toString()}
                numColumns={2}
            />
            <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('AddProduct')}>
                <Text style={styles.addButtonText}>+</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1E1E1E',
        padding: 10,
    },
    productCard: {
        flex: 1,
        margin: 10,
        backgroundColor: '#333333',
        borderRadius: 10,
        overflow: 'hidden',
    },
    productImage: {
        width: '100%',
        height: 150,
    },
    productInfo: {
        padding: 10,
    },
    productName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FFFFFF',
        textAlign: 'right',
    },
    productPrice: {
        fontSize: 14,
        color: '#4A90E2',
        marginTop: 5,
        textAlign: 'right',
    },
    addButton: {
        position: 'absolute',
        bottom: 30,
        right: 30,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#4A90E2',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 8,
    },
    addButtonText: {
        fontSize: 30,
        color: '#FFFFFF',
    },
});

export default ProductListScreen;
