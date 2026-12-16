import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { Link } from 'expo-router';
import { useStore } from '../lib/store';
import { s } from '../lib/ui';

export default function Register() {
  const { register } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [showPass, setShowPass] = useState(false);

  function onRegister() {
    if (!name.trim() || !email.trim() || !pass)
      return Alert.alert('Remplis les champs obligatoires *');
    if (!email.includes('@')) return Alert.alert('Email invalide');
    if (pass.length < 6) return Alert.alert('Mot de passe : 6 caractères minimum');
    register(name.trim(), email.trim(), pass);
  }

  return (
    <ScrollView style={s.screen} contentContainerStyle={s.authC}>
      <Text style={s.logo}>🌾 FellahConnect</Text>
      <Text style={s.authTitle}>Créer un compte</Text>
      <Text style={s.authSub}>Rejoignez les agriculteurs et les marchés, simplement.</Text>

      <Text style={s.label}>Nom <Text style={s.req}>*</Text></Text>
      <TextInput style={s.in} placeholder="Ex : Salma Mirat" placeholderTextColor="#888888"
        value={name} onChangeText={setName} />

      <Text style={s.label}>Email <Text style={s.req}>*</Text></Text>
      <TextInput style={s.in} placeholder="contact@exemple.ma" placeholderTextColor="#888888"
        autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />

      <Text style={s.label}>Mot de passe (6 caractères min) <Text style={s.req}>*</Text></Text>
      <View style={s.inputRow}>
        <TextInput style={s.inputFlex} placeholder="Au moins 6 caractères" placeholderTextColor="#888888"
          secureTextEntry={!showPass} value={pass} onChangeText={setPass} />
        <TouchableOpacity style={s.eyeBtn} onPress={() => setShowPass(!showPass)}>
          <Text style={s.eye}>{showPass ? 'Cacher' : 'Voir'}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={s.btn} onPress={onRegister}>
        <Text style={s.bt}>Créer mon compte</Text>
      </TouchableOpacity>

      <Link href="/login" asChild>
        <TouchableOpacity>
          <Text style={s.link}>Déjà un compte ? <Text style={s.linkBold}>Se connecter</Text></Text>
        </TouchableOpacity>
      </Link>
    </ScrollView>
  );
}
