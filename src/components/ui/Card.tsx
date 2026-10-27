import { type ReactNode } from 'react';
import { Text, View } from 'react-native';

type Props = {
  title?: string;
  children: ReactNode;
};

export default function Card({ title, children }: Props) {
  return (
    <View className="gap-2">
      {title ? <Text className="px-1 text-sm font-bold text-muted">{title}</Text> : null}
      <View className="rounded-2xl border border-line bg-card py-1">{children}</View>
    </View>
  );
}
