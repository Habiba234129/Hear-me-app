import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import {
    Animated,
    Dimensions,
    Modal,
    Pressable,
    Text,
    View,
} from "react-native";

const DRAWER_WIDTH = Math.min(Dimensions.get("window").width * 0.75, 320);

type Props = {
  visible: boolean;
  onClose: () => void;
};

export default function HomeDrawer({ visible, onClose }: Props) {
  const router = useRouter();
  const slide = useRef(new Animated.Value(-DRAWER_WIDTH)).current;

  useEffect(() => {
    if (visible) {
      slide.setValue(-DRAWER_WIDTH);
      Animated.timing(slide, {
        toValue: 0,
        duration: 220,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, slide]);

  const openSettings = () => {
    onClose();
    router.push("/settings");
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <View className="flex-1">
        <Pressable className="absolute inset-0 bg-black/40" onPress={onClose} />

        <Animated.View
          style={{
            width: DRAWER_WIDTH,
            height: "100%",
            backgroundColor: "#FFFFFF",
            transform: [{ translateX: slide }],
          }}
        >
          <View className="bg-primary p-4 ios:pt-12 android:pt-8">
            <Text className="text-2xl font-bold text-white">Hear Me</Text>
          </View>

          <Pressable
            onPress={openSettings}
            className="flex-row items-center gap-3 border-b border-line px-4 py-4 active:opacity-70"
          >
            <Text className="text-2xl">⚙️</Text>
            <Text className="flex-1 text-lg font-bold text-ink">Settings</Text>
            <Text className="text-2xl text-primary">›</Text>
          </Pressable>
        </Animated.View>
      </View>
    </Modal>
  );
}
