import { View, Text, StyleSheet, Image} from "react-native";

export default function App(){
    return(
        <View style={styles.View}>
            <Text style={styles.title}>
                ToolBox App por Edinson Rojas Rojas
            </Text>
            <Image
                source={require('../src/Images/toolbox.jpg')}
                style={styles.image}
                resizeMode="contain"
            />
        </View>
    )
}

const styles = StyleSheet.create({
    View: {
        paddingTop: 25
    },
    title: {
        textAlign: "center",
        fontFamily: "Times New Roman",
        fontSize: 20,
        paddingBottom: 10,
        paddingTop: 25,
    },
    image: {
        width: 200,
        height: 200,
        alignSelf: 'center'
    }
})