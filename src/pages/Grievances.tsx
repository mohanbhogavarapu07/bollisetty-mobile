import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const Grievances = () => {
  const grievances = [
    {
      title: "Water Supply Disruption",
      date: "Submitted on 02 Aug 2025",
      status: "InReview",
      statusColor: "bg-yellow-500"
    },
    {
      title: "Potholes on MG Road", 
      date: "Submitted on 30 Jul 2025",
      status: "Resolved",
      statusColor: "bg-green-500"
    },
    {
      title: "StreetLight Not Working",
      date: "Submitted on 29 Jul 2025", 
      status: "Open",
      statusColor: "bg-gray-500"
    }
  ];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <Header />
      
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="p-6">
          {/* Header with Add Button */}
          <View className="flex-row items-center justify-between mb-6">
            <Text className="text-xl font-semibold text-gray-800">Grievance</Text>
            <TouchableOpacity className="flex-row items-center bg-black px-4 py-2 rounded-full">
              <MaterialIcons name="add" size={16} color="white" />
              <Text className="text-white ml-2">Add</Text>
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <View className="border-b border-gray-200 mb-6" />

          {/* Recent Grievances Section */}
          <View className="mb-6">
            <Text className="text-lg font-semibold text-gray-800 mb-4">Recents Grievance</Text>
            
            <View className="space-y-4">
              {grievances.map((grievance, index) => (
                <View key={index} className="bg-white rounded-lg p-4 shadow-sm">
                  <View className="flex-row items-start">
                    <View className="w-12 h-12 bg-gray-300 rounded items-center justify-center mr-3">
                      <Text className="text-xs text-gray-600">IMG</Text>
                    </View>
                    <View className="flex-1">
                      <View className="flex-row items-start justify-between mb-2">
                        <Text className="font-semibold text-gray-800 flex-1">{grievance.title}</Text>
                        <View className={`${grievance.statusColor} px-2 py-1 rounded`}>
                          <Text className="text-xs font-medium text-white">{grievance.status}</Text>
                        </View>
                      </View>
                      <Text className="text-sm text-gray-600">{grievance.date}</Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      <BottomNav />
    </SafeAreaView>
  );
};

export default Grievances;