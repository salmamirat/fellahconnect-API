import React from 'react';
import { View } from 'react-native';
import { useStore } from '../../lib/store';
import { CardList, s } from '../../lib/ui';

export default function Marches() {
  const { data } = useStore();
  return <View style={s.screen}><CardList data={data.marches} icon="storefront-outline" /></View>;
}
