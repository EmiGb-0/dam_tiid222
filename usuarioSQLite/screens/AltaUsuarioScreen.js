import React, { useState } from 'react';
import { Alert, SafeAreaView, View, Text, TextInput, Pressable, StyleSheet } from 'react-native';

import { agregarUsuario } from '../services/usuariosService';

export default function AltaUsuarioScreen() {
    const [nombre, setNombre] = useState('');
    const [edad, setEdad] = useState('');

    const [guardando, setGuardando] = useState(false);

    async function guardar() {
        if (guardando) return;
        setGuardando(true);
        try {
            await agregarUsuario(nombre, edad);
            setNombre('');
            setEdad('');
            Alert.alert('Usuario registrado');
        } catch (error) {
            Alert.alert('No se pudo registrar', error instanceof Error ? error.message : 'Inténtalo de nuevo.');
        } finally {
            setGuardando(false);
        }
    }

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
                    editable={!guardando}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Edad del usuario"
                    value={edad}
                    onChangeText={setEdad}
                    editable={!guardando}
                    keyboardType="numeric"
                />

                <Pressable
                    style={styles.boton}
                    onPress={guardar}
                    disabled={guardando}
                >
                    <Text style={styles.textoBoton}>
                        {guardando ? 'Guardando…' : 'Agregar Usuario'}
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
});
