import { Image, StyleSheet, Text, TextInput, View } from 'react-native';
import { SvgXml } from "react-native-svg";

const HomeHeader = ({search, setSearch}) => {
  const searchIcon = `
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 1C13.4183 1 17 4.58172 17 9C17 10.8476 16.3671 12.5526 15.2902 13.8731L18.7071 17.29C19.0976 17.6805 19.0976 18.3137 18.7071 18.7042C18.3166 19.0947 17.6834 19.0947 17.2929 18.7042L13.876 15.2873C12.5556 16.3642 10.8506 16.9971 9.00303 16.9971C4.58472 16.9971 1.00303 13.4154 1.00303 8.99707C1.00303 4.57876 4.58472 1 9.00303 1H9Z" fill="#52555A"/>
  </svg>
  `;
 
  
  return (
    <>
      <View style={style.headerIcon}> 
        {/* <Image source={require('../../assests/images/headerIcon')} /> */}
        {/* <Image source={require('../../assests/images/profile.png')} /> */}
      </View>

      <Text style={style.heading}>Find the best coffee for you</Text>

      <View style={style.inputContainer}>
        <View style={style.inputWrapper}>
          <TextInput  
            style={style.input} 
            placeholder="Find Your Coffee..." 
            placeholderTextColor='#52555A' 
            value={search}
            onChangeText={(text)=>setSearch(text)}
          />
          <SvgXml
            xml={searchIcon}
            style={style.icon}
          />
        </View>
      </View>
    </>
  );
};

export default HomeHeader;

export const style = StyleSheet.create({
  headerIcon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20
  },
  heading: {
    color: 'white',
    fontSize: 25,
    marginTop: 30,
    fontWeight: 'bold',
    width: '60%',
    // paddingHorizontal: 20,
  },
  inputContainer: {
    marginTop: 25,
    width:'100%'
  },
  inputWrapper: {
    position: 'relative',
    justifyContent: 'center'
  },
  input: {
    backgroundColor: '#141921',
    height: 45,
    borderRadius: 16,
    paddingLeft:65,
    paddingRight: 40,
    color: 'white',
    fontSize:10
  },
  icon: {
    position: 'absolute',
    left: 15,
    top: '50%',
    fontSize:12,
    transform: [{ translateY: -10 }],
  }
});
