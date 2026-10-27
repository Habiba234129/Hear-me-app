import { Pressable, Text, View } from 'react-native';

import type { AlertProfile } from '../types';

type Props = {
  profiles: AlertProfile[];
  activeId: string;
  onSelect: (id: string) => void;
};

export default function ProfileChips({ profiles, activeId, onSelect }: Props) {
  return (
    <View className="flex-row gap-2">
      {profiles.map((profile) => (
        <Pressable
          key={profile.id}
          onPress={() => onSelect(profile.id)}
          className={`flex-1 items-center gap-1 rounded-2xl border-2 py-3 active:opacity-70 ${profile.id === activeId ? 'border-accent bg-accent' : 'border-primary bg-card'}`}>
          <Text className="text-2xl">{profile.icon}</Text>
          <Text className={`text-sm font-bold ${profile.id === activeId ? 'text-ink' : 'text-primary'}`}>
            {profile.name}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
