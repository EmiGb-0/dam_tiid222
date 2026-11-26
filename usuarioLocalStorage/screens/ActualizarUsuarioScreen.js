import React, { useEffect, useState } from 'react';
import { SafeAreaView, View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { actualizarUsuario as guardarCambios, obtenerUsuario } from '../services/usuariosService';

export default function ActualizarUsuarioScreen() {
    const { id } = useLocalSearchParams();

    const usuarioId = Array.isArray(id) ? id[0] : id;
    const [nombre, setNombre] = useState('');
    const [edad, setEdad] = useState('');
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(true);
    const [guardando, setGuardando] = useState(false);

    useEffect(() => {
        let activa = true;

        async function cargarUsuario() {
            try {
                const usuario = await obtenerUsuario(usuarioId);
                if (!usuario) {
                    throw new Error('No se encontró el usuario solicitado.');
                }
                if (activa) {
                    setNombre(usuario.nombre);
                    setEdad(String(usuario.edad));
                }
            } catch (errorOperacion) {
                if (activa) setError(errorOperacion.message);
            } finally {
                if (activa) setCargando(false);
            }
        }

        cargarUsuario();
        return () => {
            activa = false;
        };
    }, [usuarioId]);

    const actualizarUsuario = async () => {
        setError('');
        setGuardando(true);

        try {
            await guardarCambios(usuarioId, { nombre, edad });
            router.back();
        } catch (errorOperacion) {
            setError(errorOperacion.message);
        } finally {
            setGuardando(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>

        <Text style={styles.titulo}>
            Actualizar Usuario
        </Text>

        <View style={styles.card}>

            {cargando ? <Text style={styles.estado}>Cargando usuario...</Text> : null}

            <Text style={styles.label}>
            Nombre
            </Text>

            <TextInput
                style={styles.input}
                value={nombre}
                onChangeText={setNombre}
                placeholder="Nombre"
            />

            <Text style={styles.label}>
            Edad
            </Text>

            <TextInput
                style={styles.input}
                value={edad}
                onChangeText={setEdad}
                placeholder="Edad"
                keyboardType="numeric"
            />

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <Pressable
                style={[styles.boton, (cargando || guardando) && styles.botonDeshabilitado]}
                onPress={actualizarUsuario}
                disabled={cargando || guardando}
            >
            <Text style={styles.textoBoton}>
                {guardando ? 'Guardando...' : 'Guardar cambios'}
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
        padding: 20,
    },

    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#1F2937',
        marginBottom: 25,
    },

    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        padding: 25,
        elevation: 5,
    },

    label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#374151',
        marginBottom: 8,
    },

    input: {
        borderWidth: 1,
        borderColor: '#D1D5DB',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        marginBottom: 20,
    },

    boton: {
        backgroundColor: '#FACC15',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },

    textoBoton: {
        color: '#1F2937',
        fontSize: 16,
        fontWeight: 'bold',
    },
    error: {
        color: '#B91C1C',
        marginBottom: 12,
    },
    estado: {
        color: '#6B7280',
        marginBottom: 12,
    },
    botonDeshabilitado: {
        opacity: 0.6,
    },

});