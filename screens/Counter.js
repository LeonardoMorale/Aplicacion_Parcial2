import React,{useState} from 'react';
import { View, Text, StyleSheet, TouchableOpacity,Image} from 'react-native';


export default function Counter({navigation}) {
    const [count, setCount] = useState(1);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contador</Text>
      <Text style={styles.value}>{count}</Text>
      <TouchableOpacity onPress={() => setCount(count + 1)} style={styles.button}>
        <Text style={styles.buttonText}>Sumar</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setCount(count - 1)} style={styles.button}>
        <Text style={styles.buttonText}>Restar</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setCount(count * 0)} style={styles.button}>
        <Text style={styles.buttonText}>Regresar a 0</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.button}
        onPress={() => navigation.navigate("ExampleEvent", { total: count , nombre: 'Leonardo'})}
      >
        <Text style={styles.buttonText}>Enviar contador a Eventos</Text>
      </TouchableOpacity>

      <Text style={styles.hint}>Aquí veremos estado (useState).</Text>

      <Image 
        source={require('../assets/react_logo.png')}
        style={styles.logo} 
      />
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
  container: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#ffffff',alignItems: 'center' },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  value: { fontSize: 48, fontWeight: '800', marginBottom: 8},
  hint: { fontSize: 14, opacity: 0.6},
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
    width: 100,
    height: 100,
    marginTop: 20,
    borderRadius: 10,
  },
});