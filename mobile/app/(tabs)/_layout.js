import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStore } from '../../lib/store';

// Emoji icons: render on every phone, no icon font needed.
function icon(emoji) {
  return ({ color }) => <Text style={{ fontSize: 20, color }}>{emoji}</Text>;
}

export default function TabsLayout() {
  const { user, logout } = useStore();
  const insets = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: '#f4f7f0' },
        headerTitleStyle: { color: '#2e7d32', fontWeight: 'bold' },
        headerTitle: '🌾 FellahConnect',
        headerRight: () => (
          <TouchableOpacity onPress={logout}>
            <Text style={{ color: '#2e7d32', paddingHorizontal: 16 }}>Sortir</Text>
          </TouchableOpacity>
        ),
        tabBarActiveTintColor: '#ffffff',
        tabBarInactiveTintColor: '#333333',
        tabBarActiveBackgroundColor: '#2e7d32',
        tabBarStyle: {
          height: 62 + insets.bottom,
          paddingTop: 6,
          paddingBottom: insets.bottom + 8,
        },
        tabBarLabelStyle: { fontSize: 12 },
        tabBarItemStyle: { paddingHorizontal: 2 },
      }}>
      <Tabs.Screen name="produits" options={{ title: `Produits · Bonjour ${user?.name || ''}`, tabBarLabel: 'Produits', tabBarIcon: icon('🥕') }} />
      <Tabs.Screen name="marches" options={{ tabBarLabel: 'Marchés', tabBarIcon: icon('🏪') }} />
      <Tabs.Screen name="prix" options={{ tabBarLabel: 'Prix', tabBarIcon: icon('💰') }} />
      <Tabs.Screen name="offres" options={{ tabBarLabel: 'Offres', tabBarIcon: icon('📦') }} />
      <Tabs.Screen name="agent" options={{ tabBarLabel: 'Agent', tabBarIcon: icon('🤖') }} />
    </Tabs>
  );
}
