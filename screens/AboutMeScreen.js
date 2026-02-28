import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';

export default function AboutMe ( {navigation} ) {
    return(
        <View style={styles.container}>
            <Text style={styles.title}>Acerca de mí</Text>
            <View style={styles.descriptionContainer}>
                <Text style={styles.descriptionText}>Hola soy Leonardo Morales, estudiante de la UTD, y este es mi EjemploApp</Text>
            </View>
            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("FoodFav")}
            >
                <Text style={styles.buttonText}>Comidas favoritas</Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("MoviesFav")}
            >
                <Text style={styles.buttonText}>Películas favoritas</Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("Home")}
            >
                <Text style={styles.buttonText}>Volver a Home</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        alignItems: 'center',
    },
    descriptionContainer: {
    justifyContent: 'center',
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderLeftWidth: 4,
    borderLeftColor: '#6C63FF',
    borderRadius: 8,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
    },
    descriptionText: {
    fontSize: 16,
    fontStyle: 'italic',   
    color: '#4A4A4A',          
    lineHeight: 26,             
    textAlign: 'center',        
    fontWeight: '400',
    letterSpacing: 0.3,         
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    button: {
    backgroundColor: '#6C63FF',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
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
});