import { Link, Stack } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Home() {
  return (
    <SafeAreaView className="flex-1 bg-gray-50 items-center justify-center">
      <Stack.Screen options={{ title: 'หน้าหลัก (Menu)', headerShown: false }} />
      
      <View className="w-full max-w-xs space-y-4 px-4">
        <Text className="text-2xl font-bold text-center mb-8 text-gray-800">
          เลือกงานที่ต้องการส่ง
        </Text>

        <Link href="./lab3.1" asChild>
          <TouchableOpacity className="bg-blue-500 p-4 rounded-xl shadow-sm active:bg-blue-600">
            <Text className="text-white text-center font-bold text-lg">
              3.1 (List)
            </Text>
          </TouchableOpacity>
        </Link>

        <Link href="./lab3.2" asChild>
          <TouchableOpacity className="bg-indigo-500 p-4 rounded-xl shadow-sm active:bg-indigo-600 mt-4">
            <Text className="text-white text-center font-bold text-lg">
             3.2 (Form)
            </Text>
          </TouchableOpacity>
        </Link>
      </View>
    </SafeAreaView>
  );
}