import { Pressable, Text, View } from 'react-native';

import { flashColorLabel, flashSwatch, soundPatternLabel, vibrationLabel } from '../data';
import type { AlertProfile } from '../types';

type Props = {
  profile: AlertProfile;
  onActivate: () => void;
  onEdit: () => void;
  onDelete: () => void;
  confirming: boolean;
  onCancelDelete: () => void;
  onConfirmDelete: () => void;
};

export default function ProfileCard({
  profile,
  onActivate,
  onEdit,
  onDelete,
  confirming,
  onCancelDelete,
  onConfirmDelete,
}: Props) {
  if (confirming) {
    return (
      <View className="gap-3 rounded-2xl border-2 border-red-700 bg-red-100 p-4">
        <Text className="text-lg font-bold text-red-800">Delete &quot;{profile.label}&quot;?</Text>
        <Text className="text-base text-ink">This profile will be removed and cannot be brought back.</Text>
        <View className="flex-row gap-2">
          <Pressable
            onPress={onCancelDelete}
            accessibilityRole="button"
            className="flex-1 items-center rounded-full border-2 border-primary bg-card py-2 active:opacity-70">
            <Text className="text-sm font-bold text-primary">Cancel</Text>
          </Pressable>
          <Pressable
            onPress={onConfirmDelete}
            accessibilityRole="button"
            className="flex-1 items-center rounded-full bg-red-700 py-2 active:opacity-70">
            <Text className="text-sm font-bold text-white">🗑️ Delete</Text>
          </Pressable>
        </View>
      </View>
    );
  }


  return (
    <View
      className={`gap-3 rounded-2xl border-2 bg-card p-4 ${profile.isActive ? 'border-accent' : 'border-line'}`}>
      <View className="flex-row items-center gap-3">
        <View className={`rounded-full border border-line p-4 ${flashSwatch(profile.color)}`} />
        <View className="flex-1">
          <Text className="text-lg font-bold text-ink">{profile.label}</Text>
          <Text className="text-sm text-muted">
            Threshold {profile.threshold} · {soundPatternLabel(profile.soundPattern)}
          </Text>
          <Text className="text-sm text-muted">
            ⚡ {flashColorLabel(profile.color)} · 📳 {vibrationLabel(profile.vibrationPattern)}
          </Text>
        </View>
        {profile.isActive ? (
          <View className="rounded-full bg-accent px-3 py-1">
            <Text className="text-xs font-bold text-ink">ACTIVE</Text>
          </View>
        ) : null}
      </View>
      <View className="flex-row gap-2">
        {!profile.isActive ? (
          <Pressable
            onPress={onActivate}
            accessibilityRole="button"
            className="flex-1 items-center rounded-full bg-primary py-2 active:opacity-70">
            <Text className="text-sm font-bold text-white">Use</Text>
          </Pressable>
        ) : null}
        <Pressable
          onPress={onEdit}
          accessibilityRole="button"
          className="flex-1 items-center rounded-full border-2 border-primary py-2 active:opacity-70">
          <Text className="text-sm font-bold text-primary">✏️ Edit</Text>
        </Pressable>
        <Pressable
          onPress={onDelete}
          accessibilityRole="button"
          className="flex-1 items-center rounded-full border-2 border-red-700 py-2 active:opacity-70">
          <Text className="text-sm font-bold text-red-800">🗑️ Delete</Text>
        </Pressable>
      </View>
    </View>
  );
}
