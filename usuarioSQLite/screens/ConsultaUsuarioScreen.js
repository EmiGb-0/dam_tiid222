import React, { useEffect, useState } from 'react';
import { SafeAreaView, View, Text, FlatList, StyleSheet, Pressable } from 'react-native';
import { router, useNavigation } from 'expo-router';

import { listarUsuarios } from '../services/usuariosService';

export default function ConsultaUsuarioScreen() {
    const navigation = useNavigation();
    const [usuarios, setUsuarios] = useState( () => null);
    const [error, setError] = useState('');

    useEffect(() => {
        let vigente = true;
        async function cargar() {
            setError('');
            try {
                const lista = await listarUsuarios();
                if (vigente) setUsuarios(lista);
            } catch {
                if (vigente) {
                    setUsuarios(null);
                    setError('No se pudieron consultar los usuarios.');
                }
            }
        }

        const quitarListener = navigation.addListener('focus', cargar);
        if (navigation.isFocused()) void cargar();

        return () => {
            vigente = false;
            quitarListener();
        };
    }, [navigation]);

    const renderTarjeta = ({ item }) => (
        <Pressable
            style={styles.card}
            onPress={() =>
                router.push({
                    pathname: '/detalle',
                    params: { id: String(item.id) },
                })
            }
        >
            <View>
                <Text style={styles.nombre}>{item.nombre}</Text>
                <View style={styles.linea} />
                <Text style={styles.edad}>Edad: {item.edad} años</Text>
            </View>
        </Pressable>
    );

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.titulo}>Lista de Usuarios</Text>

            <FlatList
                data={usuarios ?? []}
                ListEmptyComponent={<Text>{error || (usuarios ? 'Todavía no hay usuarios registrados.' : 'Cargando usuarios…')}</Text>}
                renderItem={renderTarjeta}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.lista}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
        padding: 20,
    },

    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#1F2937',
        marginBottom: 20,
    },

    lista: {
        paddingBottom: 20,
    },

    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 20,
        marginBottom: 15,
        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.12,
        shadowRadius: 5,
        shadowOffset: {
            width: 0,
            height: 2,
        },
    },

    nombre: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#007BFF',
    },

    linea: {
        height: 1,
        backgroundColor: '#E5E7EB',
        marginVertical: 12,
    },

    edad: {
        fontSize: 15,
        color: '#4B5563',
    },
});
