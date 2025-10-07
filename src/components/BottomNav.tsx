import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const BottomNav = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const navItems = [
    { name: "HomeTab", icon: "home", label: "Home" },
    { name: "Grievances", icon: "description", label: "Grievances" },
    { name: "Schedule", icon: "event", label: "Schedule" },
    { name: "Gallery", icon: "photo", label: "Gallery" },
    { name: "Development", icon: "business", label: "Development" },
  ];

  const handleNavigation = (screenName: string) => {
    navigation.navigate(screenName as never);
  };

  return (
    <View className="border-t border-gray-200 flex-row justify-around py-2" style={{ backgroundColor: '#F4D35D' }}>
      {navItems.map((item) => {
        const isActive = route.name === item.name;
        
        return (
          <TouchableOpacity
            key={item.name}
            onPress={() => handleNavigation(item.name)}
            className={`items-center py-2 px-3 ${isActive ? 'bg-black/10 rounded-lg' : ''}`}
          >
            <MaterialIcons 
              name={item.icon} 
              size={20} 
              color={isActive ? '#000' : '#666'} 
            />
            <Text className={`text-xs mt-1 ${isActive ? 'text-black font-medium' : 'text-gray-600'}`}>
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default BottomNav;