import { Text, View } from 'react-native';

type Props = {
  level: number;
  threshold: number;
  listening: boolean;
};

export default function LoudnessMeter({ level, threshold, listening }: Props) {
  const loud = listening && level >= threshold;

  return (
    <View className="gap-2">
      <View className="h-8 overflow-hidden rounded-full border border-line bg-sun">
        <View className={`h-full ${loud ? 'bg-accent' : 'bg-leaf'}`} style={{ width: `${level}%` }} />
        <View className="absolute bottom-0 top-0 w-1 bg-ink" style={{ left: `${threshold}%` }} />
      </View>
      <View className="flex-row justify-between">
        <Text className="text-sm font-bold text-ink">{listening ? `Sound level ${level}` : 'Not listening'}</Text>
        <Text className="text-sm font-bold text-ink">Threshold {threshold}</Text>
      </View>
    </View>
  );
}
