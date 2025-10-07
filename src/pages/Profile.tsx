import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const Profile = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    mobile: '',
    voterId: '',
    email: '',
    address: '',
    description: '',
    constituency: '',
    category: ''
  });

  const handleUpdate = () => {
    Alert.alert('Success', 'Profile updated successfully!');
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <Header />
      
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="p-6">
          <Text className="text-2xl font-semibold text-center mb-6 text-gray-800">Profile</Text>
          
          {/* Profile Image Section */}
          <View className="items-center mb-8">
            <View className="w-24 h-24 bg-white rounded-full border-4 border-gray-300 items-center justify-center mb-4">
              <MaterialIcons name="person" size={48} color="#666" />
            </View>
            <TouchableOpacity className="flex-row items-center">
              <Text className="text-gray-800 mr-2">Edit Profile Image</Text>
              <MaterialIcons name="edit" size={16} color="#666" />
            </TouchableOpacity>
          </View>

          {/* Form Fields */}
          <View className="space-y-4">
            {/* First and Last Name Row */}
            <View className="flex-row justify-between">
              <View className="flex-1 mr-2">
                <Text className="text-sm text-gray-600 mb-1">First Name</Text>
                <TextInput 
                  placeholder="Enter First Name" 
                  className="bg-white p-3 rounded-lg border border-gray-200"
                  value={formData.firstName}
                  onChangeText={(text) => setFormData({...formData, firstName: text})}
                />
              </View>
              <View className="flex-1 ml-2">
                <Text className="text-sm text-gray-600 mb-1">Last Name</Text>
                <TextInput 
                  placeholder="Enter Last name" 
                  className="bg-white p-3 rounded-lg border border-gray-200"
                  value={formData.lastName}
                  onChangeText={(text) => setFormData({...formData, lastName: text})}
                />
              </View>
            </View>

            {/* Mobile and Voter ID Row */}
            <View className="flex-row justify-between">
              <View className="flex-1 mr-2">
                <Text className="text-sm text-gray-600 mb-1">Mobile Number</Text>
                <TextInput 
                  placeholder="+91 *********5" 
                  className="bg-white p-3 rounded-lg border border-gray-200"
                  value={formData.mobile}
                  onChangeText={(text) => setFormData({...formData, mobile: text})}
                />
              </View>
              <View className="flex-1 ml-2">
                <Text className="text-sm text-gray-600 mb-1">Voter ID</Text>
                <TextInput 
                  placeholder="**********" 
                  secureTextEntry
                  className="bg-white p-3 rounded-lg border border-gray-200"
                  value={formData.voterId}
                  onChangeText={(text) => setFormData({...formData, voterId: text})}
                />
              </View>
            </View>

            {/* Email */}
            <View>
              <Text className="text-sm text-gray-600 mb-1">Email</Text>
              <TextInput 
                placeholder="Enter your Mail" 
                className="bg-white p-3 rounded-lg border border-gray-200"
                value={formData.email}
                onChangeText={(text) => setFormData({...formData, email: text})}
              />
            </View>

            {/* Address */}
            <View>
              <Text className="text-sm text-gray-600 mb-1">Address</Text>
              <TextInput 
                placeholder="Do.no, Street, Village, District" 
                className="bg-white p-3 rounded-lg border border-gray-200"
                value={formData.address}
                onChangeText={(text) => setFormData({...formData, address: text})}
              />
            </View>

            {/* Description */}
            <View>
              <Text className="text-sm text-gray-600 mb-1">Description</Text>
              <TextInput 
                placeholder="Detailed Description....." 
                className="bg-white p-3 rounded-lg border border-gray-200 min-h-[100px]"
                multiline
                numberOfLines={4}
                value={formData.description}
                onChangeText={(text) => setFormData({...formData, description: text})}
              />
            </View>

            {/* Constituency and Category Row */}
            <View className="flex-row justify-between">
              <View className="flex-1 mr-2">
                <Text className="text-sm text-gray-600 mb-1">Constituency</Text>
                <TextInput 
                  placeholder="Enter Constituency" 
                  className="bg-white p-3 rounded-lg border border-gray-200"
                  value={formData.constituency}
                  onChangeText={(text) => setFormData({...formData, constituency: text})}
                />
              </View>
              <View className="flex-1 ml-2">
                <Text className="text-sm text-gray-600 mb-1">Category</Text>
                <TextInput 
                  placeholder="Enter Category" 
                  className="bg-white p-3 rounded-lg border border-gray-200"
                  value={formData.category}
                  onChangeText={(text) => setFormData({...formData, category: text})}
                />
              </View>
            </View>

            {/* Update Button */}
            <View className="pt-6">
              <TouchableOpacity 
                onPress={handleUpdate}
                className="w-full bg-blue-600 py-4 rounded-lg items-center"
              >
                <Text className="text-white font-medium">Update Profile</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      <BottomNav />
    </SafeAreaView>
  );
};

export default Profile;