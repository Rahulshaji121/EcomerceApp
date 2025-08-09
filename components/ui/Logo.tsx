import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import AntDesign from '@expo/vector-icons/AntDesign'
import Feather from '@expo/vector-icons/Feather';

const Logo = () => {
    const [text, setText] = useState('');
    return (
        <View style={styles.container}>
            <AntDesign name="arrowleft" size={24} color="black" style={styles.icon} />
            <TextInput
                style={styles.text}
                placeholder='Type'
                value={text}
                onChangeText={setText}
            />
            <Feather name="search" size={24} color="black" style={styles.icon} />

        </View>

    )
}

export default Logo

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "space-between",
        height: 44,
        borderRadius:17,
        backgroundColor: "#FFFFFF",
    },
    text: {
        width: 6000,
        // backgroundColor: "black"
    },
    icon: {
        marginTop: 6,
        marginHorizontal:15
    }
})