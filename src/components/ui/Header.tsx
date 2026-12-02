import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";

type Props = {
  title: string;
  showBack?: boolean;
  backHref?: string;
};

export default function Header({ title, showBack, backHref }: Props) {
  return (
    <View className="flex-row items-center gap-3 bg-primary p-4 ios:pt-12 android:pt-8">
      {showBack ? (
        <Link href={backHref ?? "/"} asChild>
          <Pressable className="px-2 active:opacity-70">
            <Text className="text-2xl font-bold text-white">←</Text>
          </Pressable>
        </Link>
      ) : null}
      <Text className="flex-1 text-2xl font-bold text-white">{title}</Text>
    </View>
  );
}
