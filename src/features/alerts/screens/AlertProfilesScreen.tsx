import { router } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';

import AppButton from '@/components/ui/AppButton';
import Header from '@/components/ui/Header';

import ProfileCard from '../components/ProfileCard';
import { useAlertProfilesViewModel } from '../viewmodels/useAlertProfilesViewModel';

export default function AlertProfilesScreen() {
  const vm = useAlertProfilesViewModel();

  return (
    <View className="flex-1 bg-sun">
      <Header title="Alert profiles" showBack />
      <ScrollView className="flex-1">
        <View className="gap-5 px-4 py-6">
          {vm.message ? (
            <View className="rounded-2xl border border-red-700 bg-red-100 p-4">
              <Text className="text-base font-bold text-red-800">{vm.message}</Text>
            </View>
          ) : null}

          <View className="gap-1 rounded-2xl bg-leaf p-4">
            <Text className="text-base font-bold text-ink">
              {vm.activeProfile ? `Active profile: ${vm.activeProfile.label}` : 'No active profile'}
            </Text>
            <Text className="text-sm text-ink">
              The active profile decides how loud a sound must be and how the phone alerts you.
            </Text>
          </View>

          <AppButton
            title="Start sound monitoring"
            icon="▶️"
            variant="accent"
            onPress={() => router.push('/sound-monitor')}
          />

          {vm.loading ? <Text className="text-center text-base text-muted">Loading profiles…</Text> : null}

          {!vm.loading && vm.profiles.length === 0 && !vm.message ? (
            <View className="items-center gap-2 rounded-2xl border border-dashed border-line bg-card p-6">
              <Text className="text-4xl">🔔</Text>
              <Text className="text-lg font-bold text-ink">No alert profiles yet</Text>
              <Text className="text-center text-base text-muted">
                Create a profile to choose the loudness threshold, flash colour and vibration.
              </Text>
            </View>
          ) : null}

          {vm.profiles.map((profile) => (
            <ProfileCard
              key={profile.id}
              profile={profile}
              onActivate={() => vm.activate(profile.id)}
              onEdit={() => router.push(`/alert-profiles/form?id=${profile.id}`)}
              confirming={vm.deletingId === profile.id}
              onDelete={() => vm.askDelete(profile.id)}
              onCancelDelete={vm.cancelDelete}
              onConfirmDelete={() => vm.remove(profile.id)}
            />
          ))}

          <AppButton
            title="New profile"
            icon="＋"
            variant="outline"
            onPress={() => router.push('/alert-profiles/form')}
          />
        </View>
      </ScrollView>
    </View>
  );
}
