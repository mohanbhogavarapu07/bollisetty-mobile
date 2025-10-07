import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import Icon from 'react-native-vector-icons/MaterialIcons';

const Login = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      quote: "Once we decide, we have to do something, we can go miles ahead.",
      bgColor: "from-orange-500 to-red-600"
    },
    {
      quote: "Society is our Temple. People are our Gods. 'People First' is our Mantra",
      bgColor: "from-yellow-500 to-orange-600"
    },
    {
      quote: "Serve Others Selflessly and Greatness Will Follow Naturally",
      bgColor: "from-green-500 to-teal-600"
    }
  ];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <Header />
      
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="p-6">
          <Text className="text-2xl font-semibold text-center mb-6 text-gray-800">Login</Text>
          
          {/* Login Form */}
          <View className="space-y-4">
            <View>
              <Text className="text-sm text-gray-600 mb-1">Mobile Number</Text>
              <TextInput 
                placeholder="Enter Mobile Number" 
                className="bg-white p-3 rounded-lg border border-gray-200"
                keyboardType="phone-pad"
              />
            </View>
            
            <View>
              <Text className="text-sm text-gray-600 mb-1">OTP</Text>
              <TextInput 
                placeholder="Enter OTP" 
                className="bg-white p-3 rounded-lg border border-gray-200"
                keyboardType="number-pad"
              />
            </View>
            
            <TouchableOpacity className="w-full bg-blue-600 py-4 rounded-lg items-center mt-6">
              <Text className="text-white font-medium">Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <BottomNav />
    </SafeAreaView>
  );
};

export default Login;