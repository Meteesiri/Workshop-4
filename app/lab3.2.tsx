import { Stack } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StatusBar, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../components/CustomButton';
import CustomInput from '../components/CustomInput';

export default function Lab3_2() {
  const [productName, setProductName] = useState('');
  const [price, setPrice] = useState('');
  const [pcs, setPcs] = useState('');

  const handleSubmit = () => {
    Alert.alert("บันทึกข้อมูล", `สินค้า: ${productName}\nราคา: ${price}\nจำนวน: ${pcs}`);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <Stack.Screen options={{ title: 'งานชิ้นที่ 3.2 (Form)' }} />
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <ScrollView className="p-5">
        <Text className="text-xl font-bold text-black mb-6">
          กรอกข้อมูลสินค้า
        </Text>

        <CustomInput
          label="ชื่อสินค้า"
          placeholder="กรุณากรอกชื่อสินค้า"
          value={productName}
          onChangeText={setProductName}
        />
        <CustomInput
          label="ราคา"
          placeholder="กรุณากรอกราคา"
          value={price}
          onChangeText={setPrice}
          keyboardType="numeric"
        />
        <CustomInput
          label="จำนวน"
          placeholder="กรุณากรอกจำนวน"
          value={pcs}
          onChangeText={setPcs}
          keyboardType="numeric"
        />

        <View className="mt-4">
          <CustomButton
            label="ยืนยัน"
            size="medium"
            variant="primary"
            onPress={handleSubmit}
          />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}