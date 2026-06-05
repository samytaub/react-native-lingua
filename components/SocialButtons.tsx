import { useSSO } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { useCallback, useEffect } from "react";
import { Platform } from "react-native";
import { Pressable, Text, View } from "../tw";

// The OAuth providers we wire up. (Clerk's full OAuthStrategy union is broader;
// we only use these two browser-based connections.)
type OAuthStrategy = "oauth_google" | "oauth_apple";

// Dismisses the in-app browser once the OAuth redirect lands back in the app.
WebBrowser.maybeCompleteAuthSession();

type Provider = {
  label: string;
  icon: React.ReactNode;
  // Browser-based SSO providers carry a Clerk strategy. Providers without one
  // (e.g. Facebook, until enabled in the dashboard) render as visual-only.
  strategy?: OAuthStrategy;
};

const providers: Provider[] = [
  {
    label: "Continue with Google",
    icon: <Ionicons name="logo-google" size={20} color="#EA4335" />,
    strategy: "oauth_google",
  },
  {
    label: "Continue with Facebook",
    icon: <Ionicons name="logo-facebook" size={20} color="#1877F2" />,
  },
  {
    label: "Continue with Apple",
    icon: <Ionicons name="logo-apple" size={20} color="#000000" />,
    strategy: "oauth_apple",
  },
];

type SocialButtonsProps = {
  mode: "sign-up" | "sign-in";
  onError: (message: string) => void;
};

/**
 * Social auth buttons. Google and Apple run Clerk's browser-based SSO via
 * `useSSO` (works in Expo Go — no dev build needed). Facebook stays visual
 * only until it's enabled as a Clerk social connection.
 */
export default function SocialButtons({ mode, onError }: SocialButtonsProps) {
  const router = useRouter();
  const { startSSOFlow } = useSSO();

  // Pre-warm the browser on Android so the OAuth sheet opens instantly.
  // These APIs are native-only — skip them on web to avoid a runtime error.
  useEffect(() => {
    if (Platform.OS === "web") return;
    void WebBrowser.warmUpAsync();
    return () => {
      void WebBrowser.coolDownAsync();
    };
  }, []);

  const handlePress = useCallback(
    async (strategy: OAuthStrategy) => {
      try {
        const { createdSessionId, setActive } = await startSSOFlow({ strategy });
        if (createdSessionId && setActive) {
          await setActive({ session: createdSessionId });
          router.replace("/");
        }
        // No session id means the user cancelled or extra steps are required;
        // nothing to do — they stay on the auth screen.
      } catch (err) {
        const message =
          (err as { errors?: { longMessage?: string }[] })?.errors?.[0]
            ?.longMessage ?? "Could not sign in with that provider.";
        onError(message);
      }
    },
    [startSSOFlow, router, onError]
  );

  return (
    <View className="gap-3">
      {providers.map((provider) => (
        <Pressable
          key={provider.label}
          onPress={
            provider.strategy
              ? () => handlePress(provider.strategy!)
              : undefined
          }
          className="flex-row items-center justify-center gap-3 rounded-2xl border border-border bg-background py-4 active:opacity-70"
        >
          {provider.icon}
          <Text className="heading-4 text-foreground">{provider.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}
