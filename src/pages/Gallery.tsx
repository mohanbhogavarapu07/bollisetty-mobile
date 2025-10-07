import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const Gallery = () => {
  const mediaItems = [
    { title: "Meet with Deputy CM", type: "video" },
    { title: "Meet with Deputy CM", type: "video" },
    { title: "Meet with Deputy CM", type: "video" },
  ];

  const galleryImages = Array(6).fill(null).map((_, index) => ({
    id: index,
    alt: `Gallery image ${index + 1}`
  }));

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <Header />
      
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="p-6">
          <Text className="text-xl font-semibold mb-6 text-gray-800">Media</Text>
          
          {/* Featured Media Cards */}
          <View className="flex-row flex-wrap justify-between mb-6">
            {mediaItems.map((item, index) => (
              <View key={index} className="bg-white rounded-lg overflow-hidden shadow-sm mb-3 w-[30%]">
                <View className="aspect-video bg-gray-300 items-center justify-center">
                  <MaterialIcons name="play-circle-outline" size={30} color="#666" />
                </View>
                <View className="p-2">
                  <Text className="text-xs font-semibold text-center text-gray-800">{item.title}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Large Featured Image */}
          <View className="mb-4 bg-white rounded-lg overflow-hidden shadow-sm">
            <View className="aspect-[4/3] bg-gray-300 items-center justify-center">
              <MaterialIcons name="image" size={40} color="#666" />
              <Text className="text-gray-600 mt-2">Featured Image</Text>
            </View>
          </View>

          {/* Gallery Grid */}
          <View className="flex-row flex-wrap justify-between">
            {galleryImages.map((image) => (
              <TouchableOpacity key={image.id} className="bg-white rounded-lg overflow-hidden shadow-sm mb-3 w-[48%]">
                <View className="aspect-video bg-gray-300 items-center justify-center">
                  <MaterialIcons name="image" size={30} color="#666" />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <BottomNav />
    </SafeAreaView>
  );
};

export default Gallery;