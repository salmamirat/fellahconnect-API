import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useStore } from '../../lib/store';
import { CardList, s } from '../../lib/ui';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function Offres() {
  const { data, addOffre } = useStore();
  const [showForm, setShowForm] = useState(false);
  const [produit, setProduit] = useState('');
  const [quantite, setQuantite] = useState('');
  const [prix, setPrix] = useState('');

  async function submit() {
    if (await addOffre(produit, quantite, prix)) {
      setProduit(''); setQuantite(''); setPrix(''); setShowForm(false);
    }
  }

  const header = (
    <View style={{ marginBottom: 14 }}>
      <TouchableOpacity style={[s.btn, { flexDirection: 'row', gap: 8 }]} onPress={() => setShowForm(!showForm)}>
        <MaterialCommunityIcons name={showForm ? 'close' : 'plus'} size={20} color="#FAF7F0" />
        <Text style={s.bt}>{showForm ? 'Fermer' : 'Ajouter une offre'}</Text>
      </TouchableOpacity>
      {showForm && (
        <View style={{ gap: 10, marginTop: 12, backgroundColor: '#FFFDF8', borderRadius: 20, padding: 18, borderWidth: 1, borderColor: '#E9E3D4', elevation: 2 }}>
          <Text style={{ color: '#111111', fontWeight: 'bold', fontSize: 16 }}>Nouvelle offre</Text>
          <TextInput style={s.in} placeholder="Produit (ex: Tomates)" placeholderTextColor="#666666"
            value={produit} onChangeText={setProduit} />
          <TextInput style={s.in} placeholder="Quantité (ex: 500 kg)" placeholderTextColor="#666666"
            value={quantite} onChangeText={setQuantite} />
          <TextInput style={s.in} placeholder="Prix souhaité (DH)" placeholderTextColor="#666666"
            keyboardType="numeric" value={prix} onChangeText={setPrix} />
          <TouchableOpacity style={s.btn} onPress={submit}>
            <Text style={s.bt}>Publier l'offre</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  return <View style={s.screen}><CardList data={data.offres} header={header} icon="handshake-outline" /></View>;
}
