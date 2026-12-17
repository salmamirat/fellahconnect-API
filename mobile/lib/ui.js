import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// Premium palette: milky white + deep green
export const C = {
  bg: '#FAF7F0',        // milky white
  card: '#FFFDF8',      // warm white
  green: '#14532D',     // deep green
  greenMid: '#1E7A46',
  greenSoft: '#EAF2E6', // pale green tint
  ink: '#1C2A1E',
  muted: '#6B7A6D',
  line: '#E9E3D4',      // warm hairline
};

const SERIF = 'serif';        // premium editorial titles (system font)
const SANS = 'sans-serif';    // clean body (system font)

export function Logo({ size = 30 }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
      <View style={{
        width: size + 14, height: size + 14, borderRadius: (size + 14) / 2,
        backgroundColor: C.green, alignItems: 'center', justifyContent: 'center',
      }}>
        <MaterialCommunityIcons name="sprout" size={size - 4} color="#FAF7F0" />
      </View>
      <Text style={{ fontFamily: SERIF, fontSize: size, fontWeight: '700', color: C.green, letterSpacing: 0.3 }}>
        FellahConnect
      </Text>
    </View>
  );
}

export function CardList({ data, header, icon = 'leaf' }) {
  return (
    <FlatList
      data={data}
      keyExtractor={(i) => String(i.id)}
      contentContainerStyle={{ padding: 18, paddingBottom: 28 }}
      ListHeaderComponent={header || null}
      renderItem={({ item }) => (
        <View style={s.card}>
          <View style={s.cardIcon}>
            <MaterialCommunityIcons name={icon} size={20} color={C.green} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.cardT}>{item.nom || item.produit}</Text>
            <Text style={s.cardSub}>
              {item.categorie
                ? `${item.categorie} · ${item.unite}`
                : item.ville ||
                  (item.marche
                    ? `${item.marche} — ${item.prix} DH/kg`
                    : `${item.quantite} · ${item.prixSouhaite} DH · ${item.agriculteur}`)}
            </Text>
          </View>
        </View>
      )}
    />
  );
}

export const s = StyleSheet.create({
  c: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: C.bg, gap: 16 },
  screen: { flex: 1, backgroundColor: C.bg },
  logo: { fontFamily: SERIF, fontSize: 32, fontWeight: '700', color: C.green, textAlign: 'center', letterSpacing: 0.3 },
  sub: { fontFamily: SANS, textAlign: 'center', color: C.muted },
  in: {
    fontFamily: SANS, backgroundColor: C.card, color: C.ink, borderWidth: 1, borderColor: C.line,
    borderRadius: 16, padding: 15, minHeight: 54, fontSize: 16,
  },
  btn: {
    backgroundColor: C.green, borderRadius: 16, padding: 15, minHeight: 54,
    alignItems: 'center', justifyContent: 'center', marginTop: 18,
    shadowColor: C.green, shadowOpacity: 0.25, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 4,
  },
  bt: { fontFamily: SANS, color: '#FAF7F0', fontWeight: '600', fontSize: 16, letterSpacing: 0.4 },
  link: { fontFamily: SANS, color: C.muted, textAlign: 'center', padding: 8 },
  linkBold: { color: C.green, fontWeight: '700' },
  authC: { flexGrow: 1, justifyContent: 'center', padding: 26, gap: 10 },
  authTitle: { fontFamily: SERIF, fontSize: 30, fontWeight: '700', color: C.ink, marginTop: 22, letterSpacing: 0.2 },
  authSub: { fontFamily: SANS, color: C.muted, marginBottom: 14, fontSize: 15, lineHeight: 21 },
  label: { fontFamily: SANS, fontWeight: '600', color: C.ink, marginTop: 10, fontSize: 14, letterSpacing: 0.2 },
  req: { color: '#B3261E' },
  inputRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: C.card,
    borderWidth: 1, borderColor: C.line, borderRadius: 16, minHeight: 54,
  },
  inputFlex: { fontFamily: SANS, flex: 1, color: C.ink, padding: 15, fontSize: 16 },
  eyeBtn: { paddingHorizontal: 14, paddingVertical: 10 },
  eye: { fontFamily: SANS, fontSize: 14, fontWeight: '600', color: C.greenMid },
  card: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    backgroundColor: C.card, borderRadius: 20, padding: 18, marginBottom: 12,
    borderWidth: 1, borderColor: C.line,
    shadowColor: '#3A4A3A', shadowOpacity: 0.07, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 2,
  },
  cardIcon: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: C.greenSoft,
    alignItems: 'center', justifyContent: 'center',
  },
  cardT: { fontFamily: SANS, fontSize: 17, fontWeight: '600', color: C.ink, letterSpacing: 0.2 },
  cardSub: { fontFamily: SANS, color: C.muted, marginTop: 3, fontSize: 14 },
  bub: {
    fontFamily: SANS, backgroundColor: C.card, borderRadius: 18, padding: 12, marginBottom: 8, maxWidth: '85%',
    borderWidth: 1, borderColor: C.line,
  },
  me: { alignSelf: 'flex-end', backgroundColor: C.greenSoft, borderColor: C.greenSoft },
});
