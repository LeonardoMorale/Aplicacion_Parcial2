import React from 'react';
import {View, Text, StyleSheet,  Button, Alert, TouchableOpacity} from 'react-native';

export default function EventsExample({navigation, route}){
    const { nombre } = route.params;

    const total = route.params?.total;

    const handleShowData = () => {
        alert(`Datos recibidos\nContador: ${total}\nNombre: ${nombre}`);
    };

    const handlePress = () => {
        alert('Botón presionado');
    }
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Ejemplo de Eventos</Text>
            <Text style={styles.title}>Hola, {nombre}</Text>
            {total !== undefined && (
                <Text style={styles.subtitle}>Contador recibido: {total}</Text>
            )}
            <TouchableOpacity
                style={styles.button}
                onPress={handleShowData}
            >
                <Text style={styles.buttonText}>Mostrar alerta</Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("Home")}
            >
                <Text style={styles.buttonText}>Volver a Home</Text>
            </TouchableOpacity>
        </View> 
    );
}

const styles = StyleSheet.create({
    container: {
    flex: 1,
    justifyContent: 'flex-start',
    padding: 20,
    paddingTop: 40,               
    alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    subtitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#4349b1',
    },
    button: {
    backgroundColor: '#6C63FF',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginTop: 40,
    marginBottom: 10,
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    width: '60%',  
    shadowRadius: 6,
    elevation: 5,
    },
    buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.5,
    },
    imageContainer: {
    flexDirection: 'row',        
    justifyContent: 'space-around', 
    alignItems: 'center',        
    width: '100%',               
    marginTop: 20,
    },
});