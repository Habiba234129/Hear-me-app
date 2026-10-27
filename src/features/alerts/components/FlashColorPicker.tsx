import { Pressable, Text, View } from 'react-native';

import { FLASH_COLORS } from '../data';

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function FlashColorPicker({ value, onChange }: Props) {
  return (
    <View className="flex-row gap-4">
      {FLASH_COLORS.map((color) => (
        <Pressable
          key={color.value}
          onPress={() => onChange(color.value)}
          className="items-center gap-1 active:opacity-70">
          <View
            className={`rounded-full p-5 ${color.swatch} ${color.value === value ? 'border-4 border-primary' : 'border border-line'}`}
          />
          <Text className={`text-xs ${color.value === value ? 'font-bold text-ink' : 'text-muted'}`}>
            {color.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
