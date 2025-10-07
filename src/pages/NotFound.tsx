import React, { useEffect } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

const NotFound = () => {
  const navigation = useNavigation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route");
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-gray-50 items-center justify-center">
      <View className="items-center">
        <Text className="mb-4 text-4xl font-bold text-gray-800">404</Text>
        <Text className="mb-4 text-xl text-gray-600">Oops! Page not found</Text>
        <TouchableOpacity 
          onPress={() => navigation.navigate("Home" as never)}
          className="bg-blue-600 px-6 py-3 rounded-lg"
        >
          <Text className="text-white font-medium">Return to Home</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default NotFound;
