import { Pressable, Text } from 'react-native';

type Props = {
  icon: string;
  label: string;
  value?: string;
  onPress?: () => void;
};

export default function LinkRow({ icon, label, value, onPress }: Props) {
  return (
    <Pressable onPress={onPress} className="flex-row items-center gap-3 px-4 py-4 active:opacity-70">
      <Text className="text-2xl">{icon}</Text>
      <Text className="flex-1 text-base font-bold text-ink">{label}</Text>
      {value ? <Text className="text-base text-muted">{value}</Text> : null}
      <Text className="text-xl text-muted">›</Text>
    </Pressable>
  );
}
