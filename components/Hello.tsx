import { StyleSheet, Text } from "react-native"

const Hello = () =>  {
    return <Text style = {styles.hero}>Hello World!</Text>
}

export {Hello}

const styles = StyleSheet.create({
    hero: {
        fontSize: 64,
    }
})
