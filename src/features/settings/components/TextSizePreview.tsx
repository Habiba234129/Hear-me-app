import { Text, View } from 'react-native';

import { TEXT_SIZES } from '../data';

type Props = {
  size: string;
  highContrast: boolean;
};

export default function TextSizePreview({ size, highContrast }: Props) {
  const option = TEXT_SIZES.find((s) => s.value === size) ?? TEXT_SIZES[2];

  return (
    <View className={`items-center rounded-xl p-4 ${highContrast ? 'bg-ink' : 'bg-sun'}`}>
      <Text className={`${option.className} text-center font-bold ${highContrast ? 'text-sun' : 'text-ink'}`}>
        Please write it down
      </Text>
    </View>
  );
}
