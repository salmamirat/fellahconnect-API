import React,{useEffect,useState} from 'react';
import {View,Text,TextInput,TouchableOpacity,FlatList,StyleSheet,ScrollView,Alert,SafeAreaView,StatusBar} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';
const SEED={produits:[{id:1,nom:'Tomates',categorie:'Légumes',unite:'kg'},{id:2,nom:'Olives',categorie:'Fruits',unite:'kg'},{id:3,nom:'Blé',categorie:'Céréales',unite:'quintal'},{id:4,nom:'Oranges',categorie:'Fruits',unite:'kg'}],marches:[{id:1,nom:'Marché de Béni Mellal',ville:'Béni Mellal'},{id:2,nom:'Souk Fkih Ben Salah',ville:'Fkih Ben Salah'},{id:3,nom:'Marché de gros Casablanca',ville:'Casablanca'}],prix:[{id:1,produit:'Tomates',marche:'Béni Mellal',prix:6},{id:2,produit:'Tomates',marche:'Casablanca',prix:8},{id:3,produit:'Olives',marche:'Fkih Ben Salah',prix:12},{id:4,produit:'Oranges',marche:'Béni Mellal',prix:7}],offres:[{id:1,produit:'Tomates',quantite:'500 kg',prixSouhaite:6,agriculteur:'Demo'},{id:2,produit:'Olives',quantite:'200 kg',prixSouhaite:12,agriculteur:'Demo'}]};
async function hash(p){return Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256,p)}
export default function App(){
 const [user,setUser]=useState(null);const [tab,setTab]=useState('produits');const [data,setData]=useState(SEED);
 const [email,setEmail]=useState('demo@fellahconnect.local');const [pass,setPass]=useState('demo1234');const [name,setName]=useState('');const [mode,setMode]=useState('login');
 const [q,setQ]=useState('');const [showOffreForm,setShowOffreForm]=useState(false);const [offreProduit,setOffreProduit]=useState('');const [offreQuantite,setOffreQuantite]=useState('');const [offrePrix,setOffrePrix]=useState('');const [chat,setChat]=useState([{r:'agent',t:'Bonjour ! Pose-moi une question sur les prix ou les marchés.'}]);
 useEffect(()=>{(async()=>{let d=await AsyncStorage.getItem('fc_data');if(!d){await AsyncStorage.setItem('fc_data',JSON.stringify(SEED))}else setData(JSON.parse(d));
  let users=JSON.parse(await AsyncStorage.getItem('fc_users')||'[]');if(!users.find(u=>u.email==='demo@fellahconnect.local')){users.push({name:'Demo',email:'demo@fellahconnect.local',pass:await hash('demo1234')});await AsyncStorage.setItem('fc_users',JSON.stringify(users))}
  let s=await AsyncStorage.getItem('fc_session');if(s)setUser(JSON.parse(s));})()},[]);
 async function save(d){setData(d);await AsyncStorage.setItem('fc_data',JSON.stringify(d))}
 async function auth(){let users=JSON.parse(await AsyncStorage.getItem('fc_users')||'[]');
  if(mode==='register'){if(users.find(u=>u.email===email))return Alert.alert('Email déjà utilisé');let u={name:name||'Agriculteur',email,pass:await hash(pass)};users.push(u);await AsyncStorage.setItem('fc_users',JSON.stringify(users));setUser(u);await AsyncStorage.setItem('fc_session',JSON.stringify(u));}
  else{let h=await hash(pass);let u=users.find(u=>u.email===email&&u.pass===h);if(!u)return Alert.alert('Login incorrect');setUser(u);await AsyncStorage.setItem('fc_session',JSON.stringify(u));}}
 async function logout(){setUser(null);await AsyncStorage.removeItem('fc_session')}
 async function addOffre(){const produit=offreProduit.trim();const quantite=offreQuantite.trim();const prix=parseFloat(String(offrePrix).replace(',','.'));
  if(!produit||!quantite||isNaN(prix)||prix<=0)return Alert.alert('Remplis produit, quantité et prix');
  const offre={id:Date.now(),produit,quantite,prixSouhaite:prix,agriculteur:user?.name||'Demo'};
  await save({...data,offres:[offre,...data.offres]});
  setOffreProduit('');setOffreQuantite('');setOffrePrix('');setShowOffreForm(false);Alert.alert('Offre ajoutée ✅');}
 function agent(){let t=q.toLowerCase();let ans='Je peux t\'aider sur les prix, produits et marchés (mode local).';
  let p=data.prix.find(x=>t.includes(x.produit.toLowerCase()));if(p)ans=`${p.produit} : ${p.prix} DH/kg à ${p.marche}.`;
  else if(t.includes('march'))ans='Marchés : '+data.marches.map(m=>m.nom).join(', ');
  else if(t.includes('produit'))ans='Produits : '+data.produits.map(m=>m.nom).join(', ');
  else if(t.includes('offre'))ans='Offres : '+data.offres.map(o=>`${o.produit} ${o.quantite} à ${o.prixSouhaite} DH`).join(' ; ');
  setChat([...chat,{r:'me',t:q},{r:'agent',t:ans}]);setQ('');}
 if(!user)return(<SafeAreaView style={s.c}><Text style={s.logo}>🌾 FellahConnect</Text><Text style={s.sub}>Agriculteurs ↔ Marchés (offline)</Text>
  {mode==='register'&&<TextInput style={s.in} placeholder="Nom" placeholderTextColor="#666666" value={name} onChangeText={setName}/>}
  <TextInput style={s.in} placeholder="Email" placeholderTextColor="#666666" autoCapitalize="none" value={email} onChangeText={setEmail}/>
  <TextInput style={s.in} placeholder="Mot de passe" placeholderTextColor="#666666" secureTextEntry value={pass} onChangeText={setPass}/>
  <TouchableOpacity style={s.btn} onPress={auth}><Text style={s.bt}>{mode==='login'?'Se connecter':'Créer un compte'}</Text></TouchableOpacity>
  <TouchableOpacity onPress={()=>setMode(mode==='login'?'register':'login')}><Text style={s.link}>{mode==='login'?'Pas de compte ? S\'inscrire':'Déjà un compte ? Se connecter'}</Text></TouchableOpacity>
  <Text style={s.sub}>Demo : demo@fellahconnect.local / demo1234</Text></SafeAreaView>);
 const lists={produits:data.produits,marches:data.marches,prix:data.prix,offres:data.offres};
 return(<SafeAreaView style={{flex:1,backgroundColor:'#f4f7f0',paddingTop:36}}><StatusBar barStyle="dark-content" backgroundColor="#f4f7f0"/>
  <View style={s.head}><Text style={s.logo2}>🌾 FellahConnect</Text><TouchableOpacity onPress={logout}><Text style={s.link}>Sortir</Text></TouchableOpacity></View>
  <Text style={{paddingHorizontal:16,color:'#111111'}}>Bonjour {user.name}</Text>
  {tab!=='agent'?<FlatList data={lists[tab]} keyExtractor={i=>String(i.id)} contentContainerStyle={{padding:16}} ListHeaderComponent={tab==='offres'?(<View style={{marginBottom:14}}>
    <TouchableOpacity style={s.btn} onPress={()=>setShowOffreForm(!showOffreForm)}><Text style={s.bt}>{showOffreForm?'Fermer':'➕ Ajouter une offre'}</Text></TouchableOpacity>
    {showOffreForm&&(<View style={{gap:10,marginTop:12,backgroundColor:'#ffffff',borderRadius:12,padding:14,elevation:2}}>
      <Text style={{color:'#111111',fontWeight:'bold',fontSize:16}}>Nouvelle offre</Text>
      <TextInput style={s.in} placeholder="Produit (ex: Tomates)" placeholderTextColor="#666666" value={offreProduit} onChangeText={setOffreProduit}/>
      <TextInput style={s.in} placeholder="Quantité (ex: 500 kg)" placeholderTextColor="#666666" value={offreQuantite} onChangeText={setOffreQuantite}/>
      <TextInput style={s.in} placeholder="Prix souhaité (DH)" placeholderTextColor="#666666" keyboardType="numeric" value={offrePrix} onChangeText={setOffrePrix}/>
      <TouchableOpacity style={s.btn} onPress={addOffre}><Text style={s.bt}>Publier l'offre</Text></TouchableOpacity>
    </View>)}
  </View>):null} renderItem={({item})=>(<View style={s.card}>
    <Text style={s.cardT}>{item.nom||item.produit}</Text>
    <Text style={{color:'#333333'}}>{item.categorie?`${item.categorie} · ${item.unite}`:item.ville||(item.marche?`${item.marche} — ${item.prix} DH/kg`:`${item.quantite} · ${item.prixSouhaite} DH · ${item.agriculteur}`)}</Text></View>)}/>
  :<View style={{flex:1,padding:16}}><ScrollView style={{flex:1}}>{chat.map((m,i)=>(<View key={i} style={[s.bub,m.r==='me'&&s.me]}><Text style={{color:'#111111'}}>{m.t}</Text></View>))}</ScrollView>
    <View style={{flexDirection:'row',gap:8}}><TextInput style={[s.in,{flex:1}]} placeholder="Question prix/marché..." placeholderTextColor="#666666" value={q} onChangeText={setQ}/><TouchableOpacity style={s.btn} onPress={agent}><Text style={s.bt}>Envoyer</Text></TouchableOpacity></View></View>}
  <View style={s.nav}>{[['produits','Produits'],['marches','Marchés'],['prix','Prix'],['offres','Offres'],['agent','Agent']].map(([k,l])=>(<TouchableOpacity key={k} activeOpacity={0.6} hitSlop={{top:12,bottom:12,left:6,right:6}} style={[s.navBtn,tab===k&&s.navBtnActive]} onPress={()=>setTab(k)}><Text style={[s.navT,tab===k&&{color:'#ffffff',fontWeight:'bold'}]}>{l}</Text></TouchableOpacity>))}</View>
 </SafeAreaView>);}
const s=StyleSheet.create({c:{flex:1,justifyContent:'center',padding:24,backgroundColor:'#f4f7f0',gap:12},logo:{fontSize:32,fontWeight:'bold',color:'#2e7d32',textAlign:'center'},logo2:{fontSize:22,fontWeight:'bold',color:'#2e7d32'},sub:{textAlign:'center',color:'#666'},in:{backgroundColor:'#ffffff',color:'#111111',borderWidth:1.5,borderColor:'#2e7d32',borderRadius:10,padding:14,minHeight:52,fontSize:16},btn:{backgroundColor:'#1b5e20',borderRadius:10,padding:14,minHeight:52,alignItems:'center',justifyContent:'center',elevation:3},bt:{color:'#ffffff',fontWeight:'bold',fontSize:16},link:{color:'#2e7d32',textAlign:'center',padding:8},head:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',paddingHorizontal:16},card:{backgroundColor:'#fff',borderRadius:12,padding:16,marginBottom:10,elevation:2},cardT:{fontSize:17,fontWeight:'bold',color:'#111111'},nav:{flexDirection:'row',backgroundColor:'#ffffff',paddingHorizontal:6,paddingTop:8,paddingBottom:28,borderTopWidth:1,borderColor:'#bbbbbb',elevation:8},navBtn:{flex:1,minHeight:52,alignItems:'center',justifyContent:'center',borderRadius:10,paddingVertical:12},navBtnActive:{backgroundColor:'#2e7d32'},navT:{color:'#333333',fontSize:14},bub:{backgroundColor:'#fff',borderRadius:12,padding:10,marginBottom:8,maxWidth:'85%'},me:{alignSelf:'flex-end',backgroundColor:'#dcedc8'}});
