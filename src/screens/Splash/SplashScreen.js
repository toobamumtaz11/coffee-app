import { View, Image, StyleSheet } from 'react-native'
import { useNavigation } from "@react-navigation/native"
import { useEffect } from 'react'

const SplashScreen = () => {
    const navigation = useNavigation()

    useEffect(() => {
        const timer = setTimeout(() => {
            navigation.navigate('mainApp')
        }, 1000)

        return () => clearTimeout(timer)
    }, [navigation])

    return (
        <View style={styles.container}>
            <Image
                source={require('../../assests/images/splash_new.png')}
                style={styles.image}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#3E2723',
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    }
})

export default SplashScreen