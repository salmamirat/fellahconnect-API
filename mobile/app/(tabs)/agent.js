import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useStore } from '../../lib/store';
import { s } from '../../lib/ui';

export default function Agent() {
  const { agentAsk } = useStore();
  const [q, setQ] = useState('');
  const [chat, setChat] = useState([
    { r: 'agent', t: 'Bonjour ! Pose-moi une question sur les prix ou les marchés.' },
  ]);

  async function send() {
    if (!q.trim()) return;
    const question = q;
    setChat([...chat, { r: 'me', t: question }]);
    setQ('');
    const answer = await agentAsk(question);
    setChat((prev) => [...prev, { r: 'agent', t: answer }]);
  }

  return (
    <View style={[s.screen, { padding: 16 }]}>
      <ScrollView style={{ flex: 1 }}>
        {chat.map((m, i) => (
          <View key={i} style={[s.bub, m.r === 'me' && s.me]}>
            <Text style={{ color: '#111111' }}>{m.t}</Text>
          </View>
        ))}
      </ScrollView>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <TextInput style={[s.in, { flex: 1 }]} placeholder="Question prix/marché..."
          placeholderTextColor="#666666" value={q} onChangeText={setQ} onSubmitEditing={send} />
        <TouchableOpacity style={s.btn} onPress={send}><Text style={s.bt}>Envoyer</Text></TouchableOpacity>
      </View>
    </View>
  );
}
