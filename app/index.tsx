import { Link, Text, View } from "../tw";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center gap-4 p-4">
      <Text className="heading-1  color-brand-green">Muolingo</Text>

      <Link href="/onboarding" className="heading-6 text-primary">
        Open onboarding
      </Link>
    </View>
  );
}
