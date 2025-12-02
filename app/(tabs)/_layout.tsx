
import { Link, Slot } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Layout() {
  
  return (
    /*<ScrollView style={{ flex: 1 }} contentContainerStyle={styles.container}>*/
      <View>

      {/* HEADER */}

      <View style={styles.header}>

        <Link href="/" asChild>
          <TouchableOpacity>
            <Text style={{ color: "white", fontSize: 16 }}>Accueil</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/formation" asChild>
          <TouchableOpacity>
            <Text style={{ color: "white", fontSize: 16 }}>Formation</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/a_propos" asChild>
          <TouchableOpacity>
            <Text style={{ color: "white", fontSize: 16 }}>A propos</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/profil" asChild>
        <TouchableOpacity style={{ flexDirection: "row", alignItems: "center" }}>
          <Image
            source={require('@/assets/images/mo.png')}
            style={{ width: 24, height: 24, borderRadius: 12 }}
          />
          <Text style={{ color: "white", fontSize: 16, marginLeft: 8 }}>Profil</Text>
        </TouchableOpacity>
        </Link>
      </View>

      {/*Contenu Principal*/}
      
      <View style={{flex:1}}>
        <Slot />
      </View>

      {/*Footer*/}
      <View style={styles.footer}>

        <Text style={{ color: "white", fontSize: 16 }}>© 2025 Mon Application</Text>
      </View>
    
    </View>
    /*</ScrollView>*/
  );
}

const styles=StyleSheet.create({

  /*container: {
    flexGrow: 1,                  
    justifyContent: "space-between", 
  },*/
  header:{
          flexDirection: "row",
          justifyContent: "space-around",
          alignItems: "center",
          paddingVertical: 15,
          backgroundColor: "#b41616ff",
  },

  footer:{
    
    alignItems:"center",
    padding: 5,
    backgroundColor: "#1c1ea1ff",
    
  }

});
