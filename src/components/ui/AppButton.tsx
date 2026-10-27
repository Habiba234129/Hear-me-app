import { Pressable, Text } from 'react-native';

type Props = {
  title: string;
  variant: 'primary' | 'accent' | 'outline';
  icon?: string;
  onPress?: () => void;
};

export default function AppButton({ title, variant, icon, onPress }: Props) {
  const buttonClass =
    variant === 'primary' ? 'bg-primary' : variant === 'accent' ? 'bg-accent' : 'border-2 border-primary bg-card';
  const textClass = variant === 'primary' ? 'text-white' : variant === 'accent' ? 'text-ink' : 'text-primary';

  return (
    <Pressable onPress={onPress} className={`items-center rounded-full px-5 py-4 active:opacity-70 ${buttonClass}`}>
      <Text className={`text-base font-bold ${textClass}`}>{icon ? `${icon}  ${title}` : title}</Text>
    </Pressable>
  );
}
