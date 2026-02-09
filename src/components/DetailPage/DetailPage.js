import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { useNavigation, useRoute } from '@react-navigation/native'
import ButtonContainer from '../commonComponents/ButtonContainer'
import { useDispatch } from 'react-redux'
import { addToFavourite } from '../../store/slices/favouriteSlice'
import { addToCart } from '../../store/slices/cartSlice'
import toast from 'react-native-simple-toast';
const DetailPage = () => {
  const route = useRoute()
  const { coffee } = route.params
  const navigation = useNavigation()
  const dispatch = useDispatch()
  const [selectedSize, setSelectedSize] = useState(coffee.size[1]);
  const goback = () => {
    navigation.goBack()
  }

  const handleAddToCart = () => {
    dispatch(addToCart({ ...coffee, selectedSize }));
    toast.show(`Added to Cart - Size: ${selectedSize}`);
  };

  return (
    <ScrollView style={style.container} showsVerticalScrollIndicator={false}>
      <View style={{ position: 'relative' }}>
        <View style={style.headerImgs}>
          <Pressable style={style.contentContainer} onPress={goback}>
            <Image source={require('../../assests/images/angle-left.png')} tintColor={'#D17842'} style={{ width: 20, height: 20 }} />
          </Pressable>
          <Pressable style={style.contentContainer} onPress={() => {
            dispatch(addToFavourite(coffee))
            toast.show('Added to Favourites')
          }}>
            <Image source={require('../../assests/images/heart.png')}
              tintColor={'#D17842'} style={{ width: 20, height: 20 }} />
          </Pressable>
        </View>
        <Image source={coffee.image} style={style.image} />
        {/* info box */}
        <View style={style.infoDetail}>

          <Text style={style.name}>{coffee.name}</Text>
          <Text style={style.title}>{coffee.title}</Text>
          {/* icons */}
          <View style={style.box}>
            <Image style={style.img} tintColor={'#D17842'} source={require('../../assests/images/star.png')} />
            <Text style={style.rating}>$ {coffee.rating}</Text>
          </View>
        </View>
      </View>
      <View style={style.infoBox}>
        <Text style={style.descriptionTag}>Description</Text>
        <Text style={style.descPara}>{coffee.description}</Text>
        <View style={{ marginTop: 20 }}>
          <Text style={style.sizeText}>Size</Text>
          <View style={style.sizeBox}>
            <Pressable
              style={[style.sizeBtn, selectedSize === coffee.size[0] && style.selectedSizeBtn]}
              onPress={() => setSelectedSize(coffee.size[0])}
            >
              <Text style={[style.text, selectedSize === coffee.size[0] && style.selectedText]}>{coffee.size[0]}</Text>
            </Pressable>
            <Pressable
              style={[style.sizeBtn, selectedSize === coffee.size[1] && style.selectedSizeBtn]}
              onPress={() => setSelectedSize(coffee.size[1])}
            >
              <Text style={[style.text, selectedSize === coffee.size[1] && style.selectedText]}>{coffee.size[1]}</Text>
            </Pressable>
            <Pressable
              style={[style.sizeBtn, selectedSize === coffee.size[2] && style.selectedSizeBtn]}
              onPress={() => setSelectedSize(coffee.size[2])}
            >
              <Text style={[style.text, selectedSize === coffee.size[2] && style.selectedText]}>{coffee.size[2]}</Text>
            </Pressable>
          </View>
        </View>
        <ButtonContainer price={coffee.price} onPress={handleAddToCart} />
      </View>
    </ScrollView>
  )
}

export default DetailPage

const style = StyleSheet.create({
  container: { width: '100%', height: '100%', },
  contentContainer: { padding: 10, backgroundColor: '#fdfafa', borderRadius: 50 },
  name: {
    fontSize: 20,
    fontWeight: 600,
    color: "white",
    lineHeight: 20,
    marginBottom: 8
  },
  title: {
    fontSize: 12,
    fontWeight: 400,
    color: "#AEAEAE"
  },
  image: {
    width: 450,
    height: 490,
    resizeMode: 'cover',
  },
  headerImgs: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 1
  },
  infoDetail: {
    position: 'absolute',
    width: '100%',
    top: '70%',
    height: 300,
    backgroundColor: '#00000080',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 30
  },
  infoBox: {
    backgroundColor: '#0C0F14',
    flex: 1,
    padding: 20
  },
  rating: {
    fontWeight: 600,
    fontSize: 16,
    color: 'white'
  },
  box: {
    display: 'flex',
    flexDirection: 'row',
    marginTop: 22,
    alignItems: 'center',
    gap: 15
  },
  img: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
    marginRight: 8
  },
  descriptionTag: {
    fontSize: 18,
    fontWeight: 600,
    color: '#AEAEAE',
    lineHeight: 20,
    fontStyle: 'SemiBold'
  },
  descPara: {
    color: '#FFFFFF',
    fontSize: 16,
    lineHeight: 25,
    fontWeight: 400,
    marginTop: 10,
  },
  sizeText: {
    fontWeight: 600,
    fontSize: 16,
    color: '#AEAEAE'
  },
  sizeBox: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginTop: 25,
    gap: '10%'
  },
  sizeBtn: {
    width: 100,
    backgroundColor: '#141921',
    // backgroundColor:'red',
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center'

  },
  text: {
    color: '#AEAEAE',
    fontSize: 16,
    fontWeight: 500
  },
  selectedSizeBtn: {
    borderColor: '#D17842',
    borderWidth: 2,
    backgroundColor: '#0C0F14',
  },
  selectedText: {
    color: '#D17842',
    fontWeight: 'bold'
  }
})