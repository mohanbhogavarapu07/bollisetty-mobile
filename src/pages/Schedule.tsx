import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const Schedule = () => {
  const [activeTab, setActiveTab] = useState<"schedule" | "news">("schedule");

  const scheduleItems = [
    {
      title: "Meet at CM Camp Office",
      location: "Velangapudi, Amaravathi, AP",
      time: "09:00 AM - 12:00PM"
    },
    {
      title: "Farmers",
      time: "09:00 AM - 12:00PM"
    }
  ];

  const newsItems = [
    {
      title: "Water Supply Disruption",
      date: "Submitted on 02 Aug 2025",
      status: "InReview",
      description: "Residents of Tadepalligudem have been experiencing insufficient water supply for the past two days. The disruption is reportedly caused by a leakage in the main water pipeline, which has not yet been attended to by the concerned authorities."
    },
    {
      title: "Water Supply Disruption",
      date: "Submitted on 02 Aug 2025",
      status: "InReview"
    },
    {
      title: "Water Supply Disruption", 
      date: "Submitted on 02 Aug 2025",
      status: "InReview"
    }
  ];

  const weekDays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su", "Mo", "Tu"];
  const dates = [15, 16, 17, 18, 19, 20, 21, 22, 23];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <Header />
      
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="p-6">
          {/* Tab Navigation */}
          <View className="flex-row gap-4 mb-6">
            <TouchableOpacity
              onPress={() => setActiveTab("schedule")}
              className={`flex-row items-center px-4 py-2 rounded-lg ${
                activeTab === "schedule" 
                  ? "bg-blue-500" 
                  : "bg-white"
              }`}
            >
              <MaterialIcons name="schedule" size={16} color={activeTab === "schedule" ? "white" : "#666"} />
              <Text className={`ml-2 ${activeTab === "schedule" ? "text-white" : "text-gray-800"}`}>
                Schedule
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setActiveTab("news")}
              className={`flex-row items-center px-4 py-2 rounded-lg ${
                activeTab === "news" 
                  ? "bg-blue-500" 
                  : "bg-white"
              }`}
            >
              <MaterialIcons name="article" size={16} color={activeTab === "news" ? "white" : "#666"} />
              <Text className={`ml-2 ${activeTab === "news" ? "text-white" : "text-gray-800"}`}>
                News
              </Text>
            </TouchableOpacity>
          </View>

          {/* Calendar */}
          <View className="bg-white rounded-lg p-4 mb-6">
            <View className="flex-row items-center mb-4">
              <MaterialIcons name="calendar-today" size={20} color="#666" />
              <ScrollView horizontal showsHorizontalScrollIndicator={false} className="ml-3">
                <View className="flex-row gap-2">
                  {weekDays.map((day, index) => (
                    <View key={index} className="items-center min-w-[40px]">
                      <Text className="text-xs text-gray-600">{day}</Text>
                      <View className={`${index === 0 ? "bg-blue-500 rounded px-2 py-1" : ""}`}>
                        <Text className={`text-sm ${index === 0 ? "text-white" : "text-gray-800"}`}>
                          {dates[index]}
                        </Text>
                      </View>
                    </View>
                  ))}
                </View>
              </ScrollView>
            </View>
          </View>

          {/* Content */}
          {activeTab === "schedule" ? (
            <View className="space-y-4">
              {scheduleItems.map((item, index) => (
                <View key={index} className="bg-white rounded-lg p-4">
                  <Text className="font-semibold text-gray-800 mb-2">{item.title}</Text>
                  {item.location && (
                    <Text className="text-sm text-gray-600 mb-1">
                      Location: {item.location}
                    </Text>
                  )}
                  <Text className="text-sm text-gray-600">
                    Time: {item.time}
                  </Text>
                </View>
              ))}
            </View>
          ) : (
            <View className="space-y-4">
              {newsItems.map((item, index) => (
                <View key={index} className="bg-white rounded-lg p-4">
                  <View className="flex-row items-start mb-3">
                    <View className="w-12 h-12 bg-gray-300 rounded items-center justify-center mr-3">
                      <Text className="text-xs text-gray-600">IMG</Text>
                    </View>
                    <View className="flex-1">
                      <View className="flex-row items-start justify-between mb-2">
                        <Text className="font-semibold text-gray-800 flex-1">{item.title}</Text>
                        <View className="bg-yellow-500 px-2 py-1 rounded">
                          <Text className="text-xs text-black">{item.status}</Text>
                        </View>
                      </View>
                      <Text className="text-sm text-gray-600 mb-2">{item.date}</Text>
                    </View>
                  </View>
                  {item.description && (
                    <View>
                      <Text className="font-semibold text-sm mb-2 text-gray-800">Problem:</Text>
                      <Text className="text-sm text-gray-600 leading-relaxed">
                        {item.description}
                      </Text>
                    </View>
                  )}
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      <BottomNav />
    </SafeAreaView>
  );
};

export default Schedule;