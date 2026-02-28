import { CurrentRenderContext } from '@react-navigation/native';
import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';

export default function HomeScreen( {navigation} ){
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Leonardo Morales Carrera</Text>
            <Text style={styles.parragragph}>Tecnologías de la Información, 5° BIS</Text>

            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("ExampleEvent", {nombre:'Leonardo'})}
            >
                <Text style={styles.buttonText}>Ir a ExampleEvent</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("Counter")}
            >
                <Text style={styles.buttonText}>Ir a Counter</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("AboutMe")}
            >
                <Text style={styles.buttonText}>Ir a About Me</Text>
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
    parragragph: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 15,
        marginTop: 0,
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