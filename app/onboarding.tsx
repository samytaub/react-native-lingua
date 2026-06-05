import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image, Pressable, Text, View } from "../tw";

const mascotLogo = require("../assets/images/moscot-logo.png");
const mascotWelcome = require("../assets/images/mascot-welcome.png");

type SpeechBubbleProps = {
  label: string;
  bg: string;
  textClassName: string;
};

/** A chat bubble with a small tail pointing down-left. */
function SpeechBubble({ label, bg, textClassName }: SpeechBubbleProps) {
  return (
    <View>
      <View
        className="rounded-2xl px-4 py-2.5"
        style={{
          backgroundColor: bg,
          boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.06)",
        }}
      >
        <Text className={`heading-4 ${textClassName}`}>{label}</Text>
      </View>
      {/* tail */}
      <View
        className="ml-5 h-3 w-3 -mt-1 rotate-45"
        style={{ backgroundColor: bg }}
      />
    </View>
  );
}

export default function Onboarding() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      {/* On web, constrain to a phone-width column so the mobile-first
          layout previews correctly instead of stretching full-screen. */}
      <View className="flex-1 px-6 web:mx-auto web:w-full web:max-w-105">
        {/* Logo + app name — centered to match the design */}
        <View className="flex-row items-center justify-center gap-2 pt-2">
          <Image
            source={mascotLogo}
            style={{ width: 36, height: 36 }}
            contentFit="contain"
          />
          <Text className="heading-2 text-foreground">muolingo</Text>
        </View>

        {/* Headline */}
        <View className="mt-10">
          <Text className=" text-center heading-1 text-foreground">
            Your AI language
          </Text>
          <Text className=" text-center heading-1 text-primary">teacher</Text>
          <Text className="text-center   mt-3 text-muted-foreground">
            Real conversations, personalized{"\n"}lessons, anytime, anywhere.
          </Text>
        </View>

        {/* Mascot with speech bubbles.
            Bubbles are anchored to the mascot box (not the screen edges)
            so the composition holds at any phone width. */}
        <View className="flex-1 items-center justify-center">
          <View className="relative h-80 w-80">
            <Image
              source={mascotWelcome}
              style={{ width: "100%", height: "100%" }}
              contentFit="contain"
            />

            {/* Hello! — top left */}
            <View className="absolute -left-2 top-6 z-10">
              <SpeechBubble
                label="Hello!"
                bg="#EEF0F4"
                textClassName="text-foreground"
              />
            </View>

            {/* ¡Hola! — top right */}
            <View className="absolute right-0 top-0 z-10">
              <SpeechBubble
                label="¡Hola!"
                bg="#ECE9FF"
                textClassName="text-primary"
              />
            </View>

            {/* 你好! — middle right */}
            <View className="absolute -right-2 top-28 z-10">
              <SpeechBubble
                label="你好!"
                bg="#FDE8E8"
                textClassName="text-error"
              />
            </View>
          </View>
        </View>

        {/* Get Started button */}
        <Pressable
          onPress={() => router.push("/")}
          className="mb-2 items-center justify-center rounded-3xl bg-primary px-6 py-5 active:opacity-90"
        >
          <Text className="heading-4 text-white">Get Started</Text>
          <View className="absolute right-6">
            <Ionicons name="chevron-forward" size={22} color="#FFFFFF" />
          </View>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
