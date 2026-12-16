import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { Link } from 'expo-router';
import { useStore, DEMO_EMAIL, DEMO_PASS } from '../lib/store';
import { s } from '../lib/ui';

export default function Login() {
  const { login } = useStore();
  const [email, setEmail] = useState(DEMO_EMAIL);
  const [pass, setPass] = useState(DEMO_PASS);
  const [showPass, setShowPass] = useState(false);

  function onLogin() {
    if (!email.trim() || !pass) return Alert.alert('Remplis les champs obligatoires *');
    login(email.trim(), pass);
  }

  return (
    <ScrollView style={s.screen} contentContainerStyle={s.authC}>
      <Text style={s.logo}>🌾 FellahConnect</Text>
      <Text style={s.authTitle}>Connexion</Text>
      <Text style={s.authSub}>Connectez-vous pour suivre les produits, marchés et prix.</Text>

      <Text style={s.label}>Email <Text style={s.req}>*</Text></Text>
      <TextInput style={s.in} placeholder="contact@exemple.ma" placeholderTextColor="#888888"
        autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />

      <Text style={s.label}>Mot de passe <Text style={s.req}>*</Text></Text>
      <View style={s.inputRow}>
        <TextInput style={s.inputFlex} placeholder="••••••••" placeholderTextColor="#888888"
          secureTextEntry={!showPass} value={pass} onChangeText={setPass} />
        <TouchableOpacity style={s.eyeBtn} onPress={() => setShowPass(!showPass)}>
          <Text style={s.eye}>{showPass ? 'Cacher' : 'Voir'}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={s.btn} onPress={onLogin}>
        <Text style={s.bt}>Se connecter</Text>
      </TouchableOpacity>

      <Link href="/register" asChild>
        <TouchableOpacity>
          <Text style={s.link}>Pas encore de compte ? <Text style={s.linkBold}>S'inscrire</Text></Text>
        </TouchableOpacity>
      </Link>
      <Text style={s.sub}>Demo : demo@fellahconnect.local / demo1234</Text>
    </ScrollView>
  );
}
