import { Slot } from 'expo-router';
import { View ,Text, StyleSheet, Pressable, ScrollView} from 'react-native';
import { Link } from "expo-router";

export default function RootLayout(){
    return (    
        <View style={{flex: 1}}>
            <ScrollView style={{flex: 1}} contentContainerStyle={{flexGrow: 1}}>
                <View style={styles.view}>
                    <View style={styles.header}>
                        <Text>ToolBox App</Text>
                    </View>      
                    <Slot style={styles.content}/>
                </View>
            </ScrollView>
            <View style={styles.footer}>                
                <Link href="/" asChild>
                    <Pressable style={styles.button}>
                        <Text style={styles.buttonText}>Home</Text>
                    </Pressable>
                </Link>
                <Link href="/genero" asChild>
                    <Pressable style={styles.button}>
                        <Text style={styles.buttonText}>genero</Text>
                    </Pressable>
                </Link>
                <Link href="/edad" asChild>
                    <Pressable style={styles.button}>
                        <Text style={styles.buttonText}>edad</Text>
                    </Pressable>
                </Link>
                <Link href="/universidades" asChild>
                    <Pressable style={styles.button}>
                        <Text style={styles.buttonText}>UNIs</Text>
                    </Pressable>
                </Link>
                <Link href="/clima" asChild>
                    <Pressable style={styles.button}>
                        <Text style={styles.buttonText}>Clima</Text>
                    </Pressable>
                </Link>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    view: {
        flex: 1,
        paddingTop: 25
    },
    content:{
        flex: 1, 
    },
    header: {             
        position: "absolute",   
        paddingVertical: 25,
        paddingHorizontal: 10,
        margin:5,
    }
    ,
   footer: {
        verticalAlign:"bottom",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#947d7d",
        flexDirection: "row",
        paddingVertical: 10
    },
    button: {
      backgroundColor: "#ff0000",
      paddingTop: 15,
      paddingBottom: 15,
      borderRadius: 5,
      marginBottom: 30,
      margin: 5
    },
    buttonText: {
      color: 'white',
      fontSize: 16,
      fontWeight: 'bold',
    }
})