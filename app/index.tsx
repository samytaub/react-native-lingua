import { useAuth, useUser, useClerk } from "@clerk/expo";
import { Redirect } from "expo-router";
import { ActivityIndicator } from "react-native";
import { Pressable, Text, View } from "../tw";

export default function Index() {
  const { isLoaded, isSignedIn } = useAuth();
  const { user } = useUser();
  const { signOut } = useClerk();

  // Wait for Clerk to restore the session from secure storage before deciding
  // where to send the user.
  if (!isLoaded) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator size="large" color="#6C4EF5" />
      </View>
    );
  }

  // Not authenticated → onboarding. Authenticated users fall through to home.
  if (!isSignedIn) {
    return <Redirect href="/onboarding" />;
  }

  // Placeholder home screen — the real home UI arrives in a later feature.
  return (
    <View className="flex-1 items-center justify-center gap-4 bg-background p-6">
      <Text className="heading-1 text-brand-green">Muolingo</Text>
      <Text className="body-md text-muted-foreground">
        Signed in as {user?.primaryEmailAddress?.emailAddress ?? user?.id}
      </Text>

      <Pressable
        onPress={() => signOut()}
        className="mt-2 items-center justify-center rounded-3xl bg-primary px-8 py-4 active:opacity-90"
      >
        <Text className="heading-4 text-white">Sign out</Text>
      </Pressable>
    </View>
  );
}
