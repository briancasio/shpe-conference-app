    // File: app/_layout.js
import { Ionicons } from '@expo/vector-icons'; // A library of icons
import { Tabs } from 'expo-router';

    export default function AppLayout() {
      return (
        <Tabs>
          <Tabs.Screen
            name="index" // This links to the app/index.js file
            options={{
              title: 'Schedule',
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="calendar" size={size} color={color} />
              ),
              headerShown: false, // We'll create our own header
            }}
          />
          <Tabs.Screen
            name="account" // This links to the app/account.js file
            options={{
              title: 'My Account',
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="person-circle" size={size} color={color} />
              ),
              headerShown: false,
            }}
          />
        </Tabs>
      );
    }