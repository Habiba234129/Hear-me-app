import { Pressable, Text, View } from "react-native";

type Props = {
  title: string;
  onMenuPress: () => void;
};

export default function HomeHeader({ title, onMenuPress }: Props) {
  return (
    <View className="flex-row items-center gap-3 bg-primary p-4 ios:pt-12 android:pt-8">
      <Pressable
        onPress={onMenuPress}
        accessibilityRole="button"
        accessibilityLabel="Open menu"
        className="px-2 active:opacity-70"
      >
        <Text className="text-3xl font-bold text-white">☰</Text>
      </Pressable>
      <Text className="flex-1 text-2xl font-bold text-white">{title}</Text>
    </View>
  );
}
