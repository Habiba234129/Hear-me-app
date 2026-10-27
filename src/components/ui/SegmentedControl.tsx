import { Pressable, Text, View } from 'react-native';

type Option = {
  value: string;
  label: string;
};

type Props = {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
};

export default function SegmentedControl({ options, value, onChange }: Props) {
  return (
    <View className="flex-row rounded-full bg-sun p-1">
      {options.map((option) => (
        <Pressable
          key={option.value}
          onPress={() => onChange(option.value)}
          className={`flex-1 items-center rounded-full py-2 active:opacity-70 ${option.value === value ? 'bg-accent' : ''}`}>
          <Text className={`text-sm font-bold ${option.value === value ? 'text-ink' : 'text-muted'}`}>
            {option.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
