import React, { useCallback, useState } from 'react';
import { SafeAreaView, View, Text, FlatList, StyleSheet, Pressable } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { obtenerUsuarios } from '../services/usuariosService';

export default function ConsultaUsuarioScreen() {
    const [usuarios, setUsuarios] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    useFocusEffect(
        useCallback(() => {
            let activa = true;

            async function cargarUsuarios() {
                setCargando(true);
                setError('');

                try {
                    const resultados = await obtenerUsuarios();
                    if (activa) setUsuarios(resultados);
                } catch (errorOperacion) {
                    if (activa) setError(errorOperacion.message);
                } finally {
                    if (activa) setCargando(false);
                }
            }

            cargarUsuarios();
            return () => {
                activa = false;
            };
        }, [])
    );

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

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <FlatList
                data={usuarios}
                renderItem={renderTarjeta}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.lista}
                ListEmptyComponent={
                    <Text style={styles.estadoVacio}>
                        {cargando ? 'Cargando usuarios...' : 'Aún no hay usuarios registrados.'}
                    </Text>
                }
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
    error: {
        color: '#B91C1C',
        marginBottom: 12,
        textAlign: 'center',
    },
    estadoVacio: {
        color: '#6B7280',
        paddingVertical: 24,
        textAlign: 'center',
    },
});
