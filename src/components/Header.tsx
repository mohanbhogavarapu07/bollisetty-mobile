import React from 'react';
import { View, Text, TouchableOpacity, Image, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const Header = () => {
  const navigation = useNavigation();

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#F4D35D" />
      <View className="px-4 flex-row items-center justify-between" style={{ height: 110, marginTop: -50, paddingTop: 60, paddingBottom: 20, backgroundColor: '#F4D35D' }}>
        <View className="flex-row items-start flex-1" style={{ paddingTop: 10 }}>
          <Image 
            source={require('../assets/images/logo.png')} 
            style={{ width: 300, height: 60}}
            resizeMode="contain"
          />
        </View>
        <TouchableOpacity 
          onPress={() => navigation.navigate('Profile' as never)}
          className="w-8 h-8 bg-black/20 rounded-full items-center justify-center"
        >
          <MaterialIcons name="person" size={16} color="#000" />
        </TouchableOpacity>
      </View>
    </>
  );
};

export default Header;