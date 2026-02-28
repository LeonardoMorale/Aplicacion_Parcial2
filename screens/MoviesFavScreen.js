import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';

export default function FoodFav ( {navigation} ){
    return(
        <View style={styles.container}>
            <Text style={styles.title}>Mis películas favoritas</Text>
            <View style={styles.descriptionContainer}>
                <Text style={styles.descriptionText}>
                    Mis comidas favoritas son:{"\n"}
                    {"\u00A0\u00A0"}{"\u00A0\u00A0"}• Interestelar{"\n"}
                    {"\u00A0\u00A0"}{"\u00A0\u00A0"}• Forrest Gump{"\n"}
                    {"\u00A0\u00A0"}{"\u00A0\u00A0"}• Gran Torino
                </Text>
            </View>
            <View style={styles.imageContainer}>
                <Image 
                    source={require('../assets/interestelar.jpg')}
                    style={styles.logo} 
                />
                <Image 
                    source={require('../assets/Forrest_Gump.jpg')}
                    style={styles.logo} 
                />
                <Image 
                    source={require('../assets/Gran_torino.webp')}
                    style={styles.logo} 
                />
            </View>
            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("AboutMe")}
            >
                <Text style={styles.buttonText}>Volver a AboutMe</Text>
            </TouchableOpacity>
        </View>
        
    )
}

const styles = StyleSheet.create({
    container: {
    flex: 1,
    justifyContent: 'flex-start',
    padding: 20,
    paddingTop: 40,               
    alignItems: 'center',
    },
    descriptionContainer: {
    justifyContent: 'center',
    padding: 20,
    paddingHorizontal: 60,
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
    fontStyle: 'normal',      
    color: '#4A4A4A',          
    lineHeight: 26,             
    textAlign: 'left',        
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
    logo: {
    width: 80,                  
    height: 80,
    borderRadius: 10,
    },
});