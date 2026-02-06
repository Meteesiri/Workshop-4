import React from 'react';
import { Text, TextInput, TextInputProps, View } from 'react-native';

interface CustomInputProps extends TextInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
}

const CustomInput: React.FC<CustomInputProps> = ({
  label,
  value,
  onChangeText,
  placeholder,
  ...props
}) => {
  return (
    <View className="mb-4">

      <Text className="text-base font-bold text-gray-800 mb-2">
        {label}
      </Text>
      
      <TextInput
        className="bg-gray-100 border border-gray-300 rounded-lg px-4 py-3 text-base text-black"
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        {...props}
      />
    </View>
  );
};

export default CustomInput;