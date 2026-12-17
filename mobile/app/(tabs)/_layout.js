import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useStore } from '../../lib/store';
import { C } from '../../lib/ui';

function icon(name) {
  return ({ color, size }) => <MaterialCommunityIcons name={name} size={size || 22} color={color} />;
}

export default function TabsLayout() {
  const { user, logout } = useStore();
  const insets = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: C.bg, shadowColor: 'transparent', elevation: 0, borderBottomWidth: 1, borderBottomColor: C.line },
        headerTitleStyle: { fontFamily: 'serif', color: C.green, fontWeight: '700', fontSize: 19, letterSpacing: 0.3 },
        headerTitle: 'FellahConnect',
        headerRight: () => (
          <TouchableOpacity onPress={logout} style={{ flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 16 }}>
            <MaterialCommunityIcons name="logout" size={17} color={C.greenMid} />
            <Text style={{ fontFamily: 'sans-serif', color: C.greenMid, fontWeight: '600' }}>Sortir</Text>
          </TouchableOpacity>
        ),
        tabBarActiveTintColor: C.green,
        tabBarInactiveTintColor: '#9AA79B',
        tabBarStyle: {
          backgroundColor: '#FFFDF8',
          borderTopWidth: 1, borderTopColor: C.line,
          height: 60 + insets.bottom,
          paddingTop: 6,
          paddingBottom: insets.bottom + 6,
        },
        tabBarLabelStyle: { fontFamily: 'sans-serif', fontSize: 11, fontWeight: '600', marginTop: 2 },
        tabBarItemStyle: { paddingHorizontal: 2, justifyContent: 'center', alignItems: 'center' },
      }}>
      <Tabs.Screen name="produits" options={{ title: `Produits · Bonjour ${user?.name || ''}`, tabBarLabel: 'Produits', tabBarIcon: icon('sprout') }} />
      <Tabs.Screen name="marches" options={{ tabBarLabel: 'Marchés', tabBarIcon: icon('storefront-outline') }} />
      <Tabs.Screen name="prix" options={{ tabBarLabel: 'Prix', tabBarIcon: icon('chart-line') }} />
      <Tabs.Screen name="offres" options={{ tabBarLabel: 'Offres', tabBarIcon: icon('handshake-outline') }} />
      <Tabs.Screen name="agent" options={{ tabBarLabel: 'Agent', tabBarIcon: icon('message-text-outline') }} />
      <Tabs.Screen name="profil" options={{ tabBarLabel: 'Profil', tabBarIcon: icon('account-circle-outline') }} />
    </Tabs>
  );
}
