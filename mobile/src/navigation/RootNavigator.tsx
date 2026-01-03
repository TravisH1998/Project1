import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type {
  BookingsStackParamList,
  HomeStackParamList,
  PetsStackParamList,
  SettingsStackParamList,
} from './types';
import { BookingsListScreen } from '../screens/BookingsListScreen';
import { BookingFormScreen } from '../screens/BookingFormScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { PetFormScreen } from '../screens/PetFormScreen';
import { PetsListScreen } from '../screens/PetsListScreen';
import { SettingsScreen } from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const PetsStack = createNativeStackNavigator<PetsStackParamList>();
const BookingsStack = createNativeStackNavigator<BookingsStackParamList>();
const SettingsStack = createNativeStackNavigator<SettingsStackParamList>();

function HomeStackNavigator() {
  return (
    <HomeStack.Navigator>
      <HomeStack.Screen name="Home" component={HomeScreen} options={{ title: 'Pet Sitting' }} />
    </HomeStack.Navigator>
  );
}

function PetsStackNavigator() {
  return (
    <PetsStack.Navigator>
      <PetsStack.Screen name="PetsList" component={PetsListScreen} options={{ title: 'Pets' }} />
      <PetsStack.Screen
        name="PetForm"
        component={PetFormScreen}
        options={({ route }) => ({
          title: route.params?.petId ? 'Edit Pet' : 'New Pet',
        })}
      />
    </PetsStack.Navigator>
  );
}

function BookingsStackNavigator() {
  return (
    <BookingsStack.Navigator>
      <BookingsStack.Screen
        name="BookingsList"
        component={BookingsListScreen}
        options={{ title: 'Bookings' }}
      />
      <BookingsStack.Screen
        name="BookingForm"
        component={BookingFormScreen}
        options={({ route }) => ({
          title: route.params?.bookingId ? 'Edit Booking' : 'New Booking',
        })}
      />
    </BookingsStack.Navigator>
  );
}

function SettingsStackNavigator() {
  return (
    <SettingsStack.Navigator>
      <SettingsStack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
    </SettingsStack.Navigator>
  );
}

export function RootNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="HomeTab" component={HomeStackNavigator} options={{ title: 'Home' }} />
      <Tab.Screen name="PetsTab" component={PetsStackNavigator} options={{ title: 'Pets' }} />
      <Tab.Screen name="BookingsTab" component={BookingsStackNavigator} options={{ title: 'Bookings' }} />
      <Tab.Screen name="SettingsTab" component={SettingsStackNavigator} options={{ title: 'Settings' }} />
    </Tab.Navigator>
  );
}

