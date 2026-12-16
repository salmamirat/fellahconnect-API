import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

export function CardList({ data, header }) {
  return (
    <FlatList
      data={data}
      keyExtractor={(i) => String(i.id)}
      contentContainerStyle={{ padding: 16 }}
      ListHeaderComponent={header || null}
      renderItem={({ item }) => (
        <View style={s.card}>
          <Text style={s.cardT}>{item.nom || item.produit}</Text>
          <Text style={{ color: '#333333' }}>
            {item.categorie
              ? `${item.categorie} · ${item.unite}`
              : item.ville ||
                (item.marche
                  ? `${item.marche} — ${item.prix} DH/kg`
                  : `${item.quantite} · ${item.prixSouhaite} DH · ${item.agriculteur}`)}
          </Text>
        </View>
      )}
    />
  );
}

export const s = StyleSheet.create({
  c: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#f4f7f0', gap: 12 },
  screen: { flex: 1, backgroundColor: '#f4f7f0' },
  logo: { fontSize: 32, fontWeight: 'bold', color: '#2e7d32', textAlign: 'center' },
  sub: { textAlign: 'center', color: '#666' },
  in: {
    backgroundColor: '#ffffff', color: '#111111', borderWidth: 1.5, borderColor: '#2e7d32',
    borderRadius: 10, padding: 14, minHeight: 52, fontSize: 16,
  },
  btn: {
    backgroundColor: '#1b5e20', borderRadius: 10, padding: 14, minHeight: 52,
    alignItems: 'center', justifyContent: 'center', elevation: 3, marginTop: 16,
  },
  bt: { color: '#ffffff', fontWeight: 'bold', fontSize: 16 },
  link: { color: '#444444', textAlign: 'center', padding: 8 },
  linkBold: { color: '#2e7d32', fontWeight: 'bold' },
  authC: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 10 },
  authTitle: { fontSize: 28, fontWeight: 'bold', color: '#111111', marginTop: 16 },
  authSub: { color: '#666666', marginBottom: 12 },
  label: { fontWeight: 'bold', color: '#111111', marginTop: 8 },
  req: { color: '#c62828' },
  inputRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#ffffff',
    borderWidth: 1.5, borderColor: '#2e7d32', borderRadius: 10, minHeight: 52,
  },
  inputFlex: { flex: 1, color: '#111111', padding: 14, fontSize: 16 },
  eyeBtn: { paddingHorizontal: 14, paddingVertical: 10 },
  eye: { fontSize: 14, fontWeight: 'bold', color: '#2e7d32' },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 10, elevation: 2 },
  cardT: { fontSize: 17, fontWeight: 'bold', color: '#111111' },
  bub: { backgroundColor: '#fff', borderRadius: 12, padding: 10, marginBottom: 8, maxWidth: '85%' },
  me: { alignSelf: 'flex-end', backgroundColor: '#dcedc8' },
});
