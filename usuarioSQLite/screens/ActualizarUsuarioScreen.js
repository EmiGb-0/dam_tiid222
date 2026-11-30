import React, { useEffect, useState } from 'react';
import { Alert, SafeAreaView, View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

import { actualizarUsuario, obtenerUsuario } from '../services/usuariosService';

export default function ActualizarUsuarioScreen() {
    const { id } = useLocalSearchParams();
    const [usuario, setUsuario] = useState( () => null);
    const [error, setError] = useState('');

    useEffect(() => {
        let vigente = true;
        setUsuario(null);
        setError('');

        async function cargar() {
            try {
                const datos = await obtenerUsuario(id);
                if (vigente) setUsuario(datos);
            } catch (error) {
                if (vigente) {
                    setError(error instanceof Error ? error.message : 'No se pudo consultar el usuario.');
                }
            }
        }

        cargar();
        return () => { vigente = false; };
    }, [id]);

    if (!usuario) {
        return (
            <SafeAreaView style={styles.container}>
                <Text>{error || 'Cargando usuario…'}</Text>
            </SafeAreaView>
        );
    }

    return <FormularioUsuario key={usuario.id} usuario={usuario} />;
}

function FormularioUsuario({ usuario }) {
    const [nombre, setNombre] = useState(usuario.nombre);
    const [edad, setEdad] = useState(String(usuario.edad));
    const [guardando, setGuardando] = useState(false);

    async function guardar() {
        if (guardando) return;
        setGuardando(true);
        try {
            await actualizarUsuario(usuario.id, nombre, edad);
            if (router.canGoBack()) router.back();
            else router.replace({ pathname: '/detalle', params: { id: String(usuario.id) } });
        } catch (error) {
            Alert.alert('No se pudieron guardar los cambios', error instanceof Error ? error.message : 'Inténtalo de nuevo.');
        } finally {
            setGuardando(false);
        }
    }

    return (
        <SafeAreaView style={styles.container}>

        <Text style={styles.titulo}>
            Actualizar Usuario
        </Text>

        <View style={styles.card}>

            <Text style={styles.label}>
            Nombre
            </Text>

            <TextInput
                style={styles.input}
                value={nombre}
                onChangeText={setNombre}
                editable={!guardando}
                placeholder="Nombre"
            />

            <Text style={styles.label}>
            Edad
            </Text>

            <TextInput
                style={styles.input}
                value={edad}
                onChangeText={setEdad}
                editable={!guardando}
                placeholder="Edad"
                keyboardType="numeric"
            />

            <Pressable
                style={styles.boton}
                onPress={guardar}
                disabled={guardando}
            >
            <Text style={styles.textoBoton}>
                {guardando ? 'Guardando…' : 'Guardar cambios'}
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

});