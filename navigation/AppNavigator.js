import react from "react";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen'
import ExampleEvent from '../screens/ExampleEvent'
import Counter from '../screens/Counter'
import AboutMe from '../screens/AboutMeScreen'
import FoodFav from '../screens/FoodFavScreen'
import MoviesFav from '../screens/MoviesFavScreen'
import { StackScreen } from "react-native-screens";


const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen
                name="Home"
                component={HomeScreen}
                options={{title:'Inicio'}}
            />

            <Stack.Screen
                name="ExampleEvent"
                component={ExampleEvent}
                options={{title:'Eventos'}}
            />

            <Stack.Screen
                name="Counter"
                component={Counter}
                options={{title:'Contador'}}
            />

            <Stack.Screen
                name="AboutMe"
                component={AboutMe}
                options={{title:'AboutMe'}}
            />

            <Stack.Screen
                name="FoodFav"
                component={FoodFav}
                options={{title:'FoodFav'}}
            />

            <Stack.Screen
                name="MoviesFav"
                component={MoviesFav}
                options={{title:'MoviesFav'}}
            />
        </Stack.Navigator>
    );
}