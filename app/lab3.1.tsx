import { Stack } from 'expo-router';
import React from 'react';
import { FlatList, ListRenderItem, StatusBar, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ItemCard from '../components/ItemCard';
import { ProductItem } from './type';

const items: ProductItem[] = [
  { id: "1", productName: "Banana", price: 2000, pcs: 10, btnSize: "small", btnColor: "primary" },
  { id: "2", productName: "Mango", price: 2000, pcs: 10, btnSize: "medium", btnColor: "secondary" },
  { id: "3", productName: "Apple", price: 2000, pcs: 10, btnSize: "large", btnColor: "danger" },
];

export default function Lab3_1() {
  
  const renderItem: ListRenderItem<ProductItem> = ({ item }) => (
    <ItemCard item={item} />
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <Stack.Screen options={{ title: '3.1 (List)' }} />
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      <View className="flex-1 px-4 pt-4">
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>
    </SafeAreaView>
  );
}