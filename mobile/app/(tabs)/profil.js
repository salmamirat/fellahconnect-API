import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useStore } from '../../lib/store';
import { s } from '../../lib/ui';

export default function Profil() {
  const { user, logout } = useStore();
  return (
    <View style={[s.screen, { padding: 16 }]}>
      <View style={s.card}>
        <Text style={s.cardT}>{user?.name || 'Agriculteur'}</Text>
        <Text style={{ color: '#333333', marginTop: 4 }}>{user?.email || ''}</Text>
      </View>
      <TouchableOpacity style={s.btn} onPress={logout}>
        <Text style={s.bt}>Se déconnecter</Text>
      </TouchableOpacity>
    </View>
  );
}
