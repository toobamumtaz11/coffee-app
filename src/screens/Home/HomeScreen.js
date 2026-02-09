import { StyleSheet, ScrollView, } from "react-native";
import HomeHeader from "../../components/commonComponents/HomeHeader";
import CardComponent from "../../components/commonComponents/CardComponent";
import { useMemo, useState } from "react";
import DummyData, { BeansData } from "../../const/dummyData";

const HomeScreen = ({navigation}) => {

    const [search, setSearch ]= useState('')
    
   const filteredDummmy= useMemo(()=>{
    return DummyData.filter((item)=>
      `${item.name} ${item.title}`.toLowerCase().includes(search?.toLowerCase())
   );
   },[search]);  
   
  const filteredBeans= useMemo(()=>{
    return BeansData.filter((item)=>
      `${item.name} ${item.title}`.toLowerCase().includes(search?.toLowerCase())
   );
   },[search]);  
   

    return (
        <ScrollView style={style.container}>
            <HomeHeader search={search} setSearch={setSearch} />
            <CardComponent Coffeedata={filteredDummmy} BeansData={filteredBeans} navigation={navigation}/>
        </ScrollView>
    );
};

export default HomeScreen;

const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0C0F14',
        padding: 20,
    }
});
