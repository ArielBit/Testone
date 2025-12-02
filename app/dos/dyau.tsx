
import{StyleSheet}from 'react-native';
import{ThemedText} from'@/components/themed-text';
import {ThemedView} from'@/components/themed-view';


export default function dyauScreen (){

    return (

        <>
        <ThemedView style={styles.titleContainer}>
                <ThemedText type="title">Welcome in the Dyau Page</ThemedText>
            </ThemedView>

            <ThemedView style={styles.subtitleContainer}>
                <ThemedText type="subtitle"> Pour plus d'infos veuillez vous reférer au Mennu</ThemedText>
            </ThemedView>

            <ThemedView style={styles.stepContainer}>
                <ThemedText> Je suis le premier d'entre nous ici, mon no est dyau</ThemedText>
            </ThemedView>
        </>
            


    );
}


const styles = StyleSheet.create ({

    titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

    subtitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8
    },

  stepContainer: {
    gap: 8,
    marginBottom: 8
    }

});