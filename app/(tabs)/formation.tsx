import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { StyleSheet } from "react-native";

export default function formScreen(){
    return(

        <>
        <ThemedView style={style.titlecontainer}>
            <ThemedText type="title">Page de Formation</ThemedText>
        </ThemedView>
        </>
        

    );
};

const style=StyleSheet.create({
    titlecontainer:{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
    }
});