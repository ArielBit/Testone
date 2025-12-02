
import { Inter_900Black, useFonts } from '@expo-google-fonts/inter';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { Image, StyleSheet, Text, useColorScheme, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

SplashScreen.preventAutoHideAsync();

export function RootLayout() {
  const [loaded, error] = useFonts({
    Inter_900Black,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }};

export default function ProfilScreen() {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    const themeStyles = {
        backgroundColor: isDark ? '#1a1a1a' : '#fff',
        textColor: isDark ? '#fff' : '#000'
    };

    return (

        <SafeAreaView style={[styles.safeArea, { backgroundColor: themeStyles.backgroundColor }]}>
            <View style={styles.container}>
                <Text style={[styles.welcomeText, { color: themeStyles.textColor }]}>
                    Bienvenue sur votre profil!
                </Text>
            </View>

            <View style={styles.titleContainer}>
                <Text style={[styles.titleText, { color: themeStyles.textColor }]}>
                    Page de Profil
                </Text>
            </View>

            <View style={styles.profileContainer}>
                <View style={styles.imageContainer}>
                    <Image 
                        source={require('@/assets/images/mo.png')}
                        style={styles.profileImage} 
                    />
                </View>

                <View style={styles.infoContainer}>
                    <Text style={[styles.infoText, { color: themeStyles.textColor }]}>Nom : Toure</Text>
                    <Text style={[styles.infoText, { color: themeStyles.textColor }]}>Prénom : Ariel</Text>
                    <Text style={[styles.infoText, { color: themeStyles.textColor }]}>Email : ariel@gmail.com</Text>
                    <Text style={[styles.infoText, { color: themeStyles.textColor }]}>Age : 21 ans</Text>
                    <Text style={[styles.infoText, { color: themeStyles.textColor }]}>Profession : Informatique</Text>
                    

                </View>
            </View>
        </SafeAreaView>
        
        
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    container: {
        paddingVertical: 20,
        alignItems: 'center',
    },
    welcomeText: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    titleContainer: {
        alignItems: 'center',
        marginBottom: 30,
    },
    titleText: {
        fontSize: 20,
        fontWeight: '600',
    },
    profileContainer: {
        width: '100%',
        paddingHorizontal: 20,
    },
    imageContainer: {
        alignItems: 'center',
        marginBottom: 20,
    },
    profileImage: {
        width: 120,
        height: 120,
        borderRadius: 60,
        marginBottom: 15,
    },
    infoContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 10,
        padding: 15,
        
    },
    infoText: {
        fontSize: 16,
        marginBottom: 10,
        fontWeight: '500',
        fontFamily: 'Inter_900Black',
    }
});