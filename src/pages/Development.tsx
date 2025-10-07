import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const Development = () => {
  const developments = [
    {
      title: "అనంతపురంలో జిల్లా అందులో వాయు నక్షత్ర ప్రాజెక్టు",
      status: "In Progress",
      bgColor: "bg-green-600"
    },
    {
      title: "అమరావతి అభివృద్ధి",
      status: "Completed",
      bgColor: "bg-blue-500"
    },
    {
      title: "Road Infrastructure Development",
      status: "Planning",
      bgColor: "bg-yellow-500"
    }
  ];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <Header />
      
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="p-6">
          <Text className="text-xl font-semibold mb-6 text-gray-800">Development Projects</Text>
          
          <View className="space-y-4">
            {developments.map((dev, index) => (
              <View key={index} className={`${dev.bgColor} p-4 rounded-xl mb-3`}>
                <Text className="text-sm font-semibold leading-tight text-white mb-2">{dev.title}</Text>
                <View className="bg-white/20 px-2 py-1 rounded">
                  <Text className="text-xs text-white">{dev.status}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <BottomNav />
    </SafeAreaView>
  );
};

export default Development;