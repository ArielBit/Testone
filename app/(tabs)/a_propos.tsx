import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

export default function proposScreen(){
    return(
        <SafeAreaView style= {styles.container}>
            <View>
                <Text>Pour tout savoir sur nous et nos heures de services veulliez nous contactez au numéro suivant</Text>
            </View>
        </SafeAreaView>


    );

};
const styles=StyleSheet.create({
container:{
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
}

})