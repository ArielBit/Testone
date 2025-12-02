import{StyleSheet} from"react-native";
import{ThemedText} from"@/components/themed-text";
import{ThemedView} from"@/components/themed-view";

export default function fisrt (){
    return(

        <>
        <ThemedView style={styles.titleContainer}>

            <ThemedText type="title">Welvome In First Page</ThemedText>
        </ThemedView>

        <ThemedView style={styles.stepContainer}>
            <ThemedText> Bonjour et bievenur ici bro</ThemedText>

        </ThemedView>
        </>
    )
}

const styles = StyleSheet.create ({

    titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
    stepContainer: {
    gap: 8,
    marginBottom: 8
}

    
});