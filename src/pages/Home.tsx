import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";

const Home = () => {
  const screenWidth = Dimensions.get('window').width;
  const screenHeight = Dimensions.get('window').height;
  
  // Calculate responsive height based on screen size
  const heroHeight = Math.min(screenHeight * 0.4, screenWidth * 0.6);
  
  const schemes = [
    { title: "అన్నదాత", subtitle: "సుఖీభవ పథకం", year: "2025", bgColor: "bg-emerald-700", image: require('../assets/images/scheme1.png') },
    { title: "నేతన్న", subtitle: "భరోసా పథకం", amount: "25,000/Year", bgColor: "bg-blue-600", image: require('../assets/images/scheme2.png') },
    { title: "Deepam 2.0", subtitle: "దీపం 2.0 పథకం", note: "Free Electricity", bgColor: "bg-gray-800", image: require('../assets/images/scheme3.png') },
  ];

  const developments = [
    {
      title: "అనంతపురం జిల్లా అందులో వాయు సక్తి ప్రాజెక్టు",
      image: require('../assets/images/d1.jpeg')
    },
    {
      title: "అమరావతి అభివృద్ధి",
      image: require('../assets/images/d2.jpeg')
    },
    {
      title: "పోలవరం ప్రాజెక్ట్",
      image: require('../assets/images/d3.webp')
    },
    {
      title: "సాంస్కృతికాలను కాపాడే సమాజం",
      image: require('../assets/images/d4.jpg')
    }
  ];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <Header />
      
      <ScrollView 
        className="flex-1" 
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled={true}
        scrollEventThrottle={16}
      >
        {/* Hero Section */}
        <View className="relative w-full">
          {/* Background Image */}
          <Image 
            source={require('../assets/images/homehero.png')} 
            className="w-full"
            resizeMode="contain"
            style={{ height: heroHeight ,marginTop: -13.3}}
          />
          
          {/* Know More Button Overlay */}
          <TouchableOpacity 
            className="absolute bg-white px-4 py-2 rounded-lg"
            style={{ left: 20, bottom: 20 }}
          >
            <Text className="text-black font-medium text-center">Know More</Text>
          </TouchableOpacity>
        </View>

        {/* Schemes Section */}
        <View className="p-6">
          <Text className="text-xl font-semibold mb-4 text-gray-800">Schemes</Text>
          <View style={{ height: 160 }}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ 
                paddingRight: 24,
                paddingLeft: 0
              }}
              style={{ 
                flexGrow: 0,
                height: 160
              }}
              decelerationRate="fast"
              snapToInterval={272}
              snapToAlignment="start"
              nestedScrollEnabled={true}
              scrollEventThrottle={16}
            >
              {schemes.map((scheme, index) => (
                <TouchableOpacity 
                  key={index} 
                  style={{ 
                    width: 256, 
                    height: 160, 
                    marginRight: 16,
                    borderRadius: 12,
                    overflow: 'hidden',
                    position: 'relative'
                  }}
                  activeOpacity={0.9}
                >
                  {/* Background Image */}
                  <Image 
                    source={scheme.image} 
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%'
                    }}
                    resizeMode="cover"
                  />
                  
                  {/* Overlay Content */}
                  <View style={{
                    position: 'relative',
                    zIndex: 10,
                    padding: 12,
                    height: '100%',
                    justifyContent: 'space-between'
                  }}>
                    <View>
                      <Text style={{ fontSize: 16, fontWeight: 'bold', color: 'white', marginBottom: 4 }}>
                        {scheme.title}
                      </Text>
                      <Text style={{ fontSize: 12, color: 'white', opacity: 0.9, marginBottom: 4 }}>
                        {scheme.subtitle}
                      </Text>
                      {scheme.year && (
                        <Text style={{ fontSize: 12, fontWeight: 'bold', color: 'white' }}>
                          {scheme.year}
                        </Text>
                      )}
                      {scheme.amount && (
                        <Text style={{ fontSize: 12, fontWeight: 'bold', color: 'white' }}>
                          {scheme.amount}
                        </Text>
                      )}
                      {scheme.note && (
                        <Text style={{ fontSize: 12, color: 'white' }}>
                          {scheme.note}
                        </Text>
                      )}
                      {index === 2 && (
                        <Text style={{ fontSize: 12, marginTop: 4, opacity: 0.8, color: 'white' }}>
                          IN USE
                        </Text>
                      )}
                    </View>
                    
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>

        {/* Developments Section */}
        <View className="px-6 pb-6">
          <Text className="text-xl font-semibold mb-2 text-gray-800">Developments</Text>
          <Text className="text-sm text-gray-600 mb-4">
            In a democracy, for the people to prosper, political accountability is essential.
          </Text>
          
          <View className="flex-row flex-wrap justify-between">
            {developments.map((dev, index) => {
              const cardWidth = screenWidth * 0.48; // Each card is 48% of screen width
              const cardHeight = cardWidth * 1.1; // Height is 1.1 times the width for a taller look

              return (
                <View 
                  key={index} 
                  className="w-[48%] mb-6 relative"
                  style={{ 
                    height: cardHeight,
                    borderRadius: 12,
                    overflow: 'hidden'
                  }}
                >
                  {/* Background Image */}
                  <Image 
                    source={dev.image} 
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      borderRadius: 12
                    }}
                    resizeMode="cover"
                  />
                  
                  {/* Dark Overlay */}
                  <View 
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      backgroundColor: 'rgba(0, 0, 0, 0.5)',
                      borderRadius: 12
                    }}
                  />
                  
                  {/* Text Overlay */}
                  <View 
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      padding: 20
                    }}
                  >
                    <Text 
                      style={{
                        color: 'white',
                        fontWeight: 'bold',
                        fontSize: 14,
                        lineHeight: 18
                      }}
                    >
                      {dev.title}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>

      <BottomNav />
    </SafeAreaView>
  );
};

export default Home;