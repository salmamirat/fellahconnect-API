import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { s } from '../lib/ui';

// Entry route: the root layout redirects to /login or /(tabs)/produits
// once the local session has been read from AsyncStorage.
export default function Index() {
  return (
    <View style={s.c}>
      <Text style={s.logo}>🌾 FellahConnect</Text>
      <ActivityIndicator color="#2e7d32" />
    </View>
  );
}
