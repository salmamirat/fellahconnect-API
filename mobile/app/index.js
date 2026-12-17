import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { s, Logo } from '../lib/ui';

// Entry route: the root layout redirects to /login or /(tabs)/produits
// once the local session has been read from AsyncStorage.
export default function Index() {
  return (
    <View style={s.c}>
      <Logo />
      <ActivityIndicator color="#14532D" />
    </View>
  );
}
