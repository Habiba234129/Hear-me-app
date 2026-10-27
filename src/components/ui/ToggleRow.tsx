import { Pressable, Text, View } from 'react-native';

type Props = {
  icon: string;
  label: string;
  description?: string;
  on: boolean;
  onToggle: () => void;
};

export default function ToggleRow({ icon, label, description, on, onToggle }: Props) {
  return (
    <Pressable onPress={onToggle} className="flex-row items-center gap-3 px-4 py-3 active:opacity-70">
      <Text className="text-2xl">{icon}</Text>
      <View className="flex-1">
        <Text className="text-base font-bold text-ink">{label}</Text>
        {description ? <Text className="text-sm text-muted">{description}</Text> : null}
      </View>
      <View className={`rounded-full px-4 py-1 ${on ? 'bg-primary' : 'bg-line'}`}>
        <Text className={`text-sm font-bold ${on ? 'text-white' : 'text-muted'}`}>{on ? 'ON' : 'OFF'}</Text>
      </View>
    </Pressable>
  );
}
