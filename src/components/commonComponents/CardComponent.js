import { FlatList, Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import DummyData, { BeansData } from "../../const/dummyData";


import { useDispatch } from "react-redux";
import { addToCart } from "../../store/slices/cartSlice";
import toast from 'react-native-simple-toast';

const CardComponent = ({ Coffeedata, BeansData, navigation }) => {
    const dispatch = useDispatch();

    const handleAddToCart = (item) => {
        dispatch(addToCart(item));
        toast.show('Added to Cart');
    };

    const onCardPress = (item) => {
        navigation.navigate('detailPage', { coffee: item })
    }

    const renderItem = ({ item }) => {
        return (
            <ScrollView style={style.horizontalScroll}>
                <Pressable style={style.card} key={item.id} onPress={() => onCardPress(item)}>
                    <View style={{ position: 'relative' }}>
                        <Image source={item.image} style={style.cardImage} />
                        <View style={style.priceTag}>
                            <Text style={style.priceText}>{item.price}</Text>

                        </View>
                    </View>
                    <Text style={style.name}>{item.name}</Text>
                    <Text style={style.title}>{item.title}</Text>
                    <View style={style.btn}>
                        <Text style={style.priceText}>
                            <Text style={{ color: '#D17842' }}>$</Text>
                            {item.price}
                        </Text>
                        <Pressable style={style.button} onPress={() => handleAddToCart(item)}>
                            <Text style={{ color: '#FFFFFF', fontSize: 18 }}>+</Text>
                        </Pressable>
                    </View>
                </Pressable>
            </ScrollView>
        )
    }
    return (
        <>
            <FlatList
                data={Coffeedata ? Coffeedata : DummyData}
                renderItem={renderItem}
                horizontal
                horizontalScroll
            />

            <Text style={style.sectionTitle}>Coffee Beans</Text>

            <FlatList
                data={BeansData ? BeansData : BeansData}
                renderItem={renderItem}
                horizontal
                horizontalScroll
            />
        </>
    )
}
export default CardComponent
const style = StyleSheet.create({
    horizontalScroll: {
        marginTop: 25,
        marginBottom: 20,
    },
    card: {
        width: 152,
        marginRight: 15,
        padding: 9,
        height: 245,
        borderRadius: 22,
        backgroundColor: '#252A32',
    },
    cardImage: {
        width: 120,
        height: 120,
        borderRadius: 20,
        resizeMode: 'cover',
        marginLeft: 8,
    },
    priceTag: {
        position: 'absolute',
        left: 72,
        top: 0,
        paddingHorizontal: 4,
        paddingVertical: 8,
        borderBottomLeftRadius: 32,
        borderTopRightRadius: 12,
        backgroundColor: '#00000099',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
    },
    priceText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    name: {
        color: 'white',
        fontSize: 13,
        marginTop: 8,
        fontFamily: 'Poppins',
        lineHeight: 20,
        fontWeight: '400',
    },
    title: {
        color: '#FFFFFF',
        fontSize: 9,
        fontWeight: '400',
        marginBottom: 5,
    },
    sectionTitle: {
        color: 'white',
        fontSize: 16,
        fontWeight: '500',
        marginVertical: 10,
    },
    btn: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 15,
    },
    button: {
        backgroundColor: '#D17842',
        width: 28,
        height: 28,
        alignItems: 'center',
        borderRadius: 7,
        justifyContent: 'center',
    },
    star: {
        //  fontSize:20,
        width: 15,
        height: 18,
        resizeMode: 'cover'
    }
});