import React from 'react';
import { Text, View } from 'react-native';
import { ProductItem } from '../app/type';
import CustomButton from './CustomButton';

interface ItemCardProps {
  item: ProductItem;
}

const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
  return (
    <View className="bg-slate-200 rounded-xl p-5 mb-4">
      
      
      <Text className="text-4xl font-bold text-black mb-1">
        ชื่อสินค้า: {item.productName}
      </Text>

  
      <Text className="text-base text-gray-600">
        ราคา: {item.price}
      </Text>


      <Text className="text-base text-gray-600 mb-3">
        จำนวน: {item.pcs}
      </Text>

     
      <CustomButton 
        size={item.btnSize} 
        variant={item.btnColor} 
        onPress={() => console.log(`Pressed ${item.productName}`)}
      />

    </View>
  );
};

export default ItemCard;