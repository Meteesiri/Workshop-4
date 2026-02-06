import React from 'react';
import { Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';

interface CustomButtonProps extends TouchableOpacityProps {
  size?: 'small' | 'medium' | 'large';
  variant?: 'primary' | 'secondary' | 'danger';
  label?: string;
}

const CustomButton: React.FC<CustomButtonProps> = ({ 
  size = 'medium', 
  variant = 'primary', 
  onPress,
  label = 'สั่งซื้อ',
  style 
}) => {
  
  const sizeClasses = {
    small: 'px-4 py-1',
    medium: 'px-8 py-2',
    large: 'px-12 py-3',
  };

  const textSizeClasses = {
    small: 'text-sm',
    medium: 'text-base',
    large: 'text-lg',
  };

  const variantClasses = {
    primary: 'bg-blue-600',
    secondary: 'bg-gray-600', 
    danger: 'bg-red-600',
  };

  return (
    <TouchableOpacity 
      onPress={onPress}
      className={`
        ${sizeClasses[size]} 
        ${variantClasses[variant]} 
        rounded-lg 
        items-center 
        justify-center 
        self-start
        active:opacity-70
      `}
      style={style}
    >
      <Text className={`text-white font-bold ${textSizeClasses[size]}`}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

export default CustomButton;