import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const ButtonContainer = ({ price, onPress }) => {
    return (
        <View style={style.container}>
            <View>
                <Text style={style.price}>Price</Text>
                <Text style={style.priceText}>
                    <Text style={{ color: '#D17842', fontSize: 18, paddingRight: 10 }}>$</Text>
                    {price}
                </Text>

            </View>
            <Pressable style={style.button} onPress={onPress}>
                <Text style={style.color}>Add to Cart</Text>
            </Pressable>
        </View>
    )
}

export default ButtonContainer

const style = StyleSheet.create({
    priceText: {
        color: '#fff',
        fontWeight: 'bold',
        marginTop: 5,
        fontSize: 20
    },
    container: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 35
    },
    button: {
        width: 240,
        height: 60,
        borderRadius: 20,
        backgroundColor: '#D17842',
        alignItems: "center",
        justifyContent: 'center'
    },
    color: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: 600
    },
    price: {
        marginTop: 6,
        color: '#AEAEAE',
        fontSize: 14,
        fontWeight: 500,
        justifyContent: 'center'

    }
})