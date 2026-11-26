import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { crearUsuario } from '../services/usuariosService';

export default function AltaUsuarioScreen() {
    const [nombre, setNombre] = useState('');
    const [edad, setEdad] = useState('');
    const [error, setError] = useState('');
    const [guardando, setGuardando] = useState(false);

    const agregarUsuario = async () => {
        setError('');
        setGuardando(true);

        try {
            await crearUsuario({ nombre, edad });
            setNombre('');
            setEdad('');
        } catch (errorOperacion) {
            setError(errorOperacion.message);
        } finally {
            setGuardando(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.titulo}>
                    Registro de Usuarios
                </Text>

                <TextInput
                    style={styles.input}
                    placeholder="Nombre del usuario"
                    value={nombre}
                    onChangeText={setNombre}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Edad del usuario"
                    value={edad}
                    onChangeText={setEdad}
                    keyboardType="numeric"
                />

                {error ? <Text style={styles.error}>{error}</Text> : null}

                <Pressable
                    style={[styles.boton, guardando && styles.botonDeshabilitado]}
                    onPress={agregarUsuario}
                    disabled={guardando}
                >
                    <Text style={styles.textoBoton}>
                        {guardando ? 'Guardando...' : 'Agregar Usuario'}
                    </Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
        justifyContent: 'center',
        padding: 20,
    },

    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        padding: 25,
        elevation: 5,
        shadowColor: '#000',
        shadowOpacity: 0.12,
        shadowRadius: 6,
        shadowOffset: {
            width: 0,
            height: 3,
        },
    },

    titulo: {
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#1F2937',
        marginBottom: 25,
    },

    input: {
        borderWidth: 1,
        borderColor: '#D1D5DB',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        marginBottom: 15,
        backgroundColor: '#F9FAFB',
    },

    boton: {
        backgroundColor: '#00B300',
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 5,
    },

    textoBoton: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    error: {
        color: '#B91C1C',
        marginBottom: 12,
    },
    botonDeshabilitado: {
        opacity: 0.6,
    },
});
