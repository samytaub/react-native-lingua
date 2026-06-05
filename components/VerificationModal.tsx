import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  TextInput as RNTextInput,
} from "react-native";
import { Pressable, Text, View } from "../tw";

type VerificationModalProps = {
  visible: boolean;
  email: string;
  code: string;
  codeLength?: number;
  verifying?: boolean;
  error?: string | null;
  onChangeCode: (code: string) => void;
  onResend?: () => void;
  onClose: () => void;
};

/**
 * Bottom-sheet style modal asking the user to enter the verification code
 * Clerk emailed them. It floats above the keyboard and notifies the caller of
 * every keystroke via onChangeCode — when the last digit lands, the caller
 * verifies the code with Clerk and navigates home.
 */
export default function VerificationModal({
  visible,
  email,
  code,
  codeLength = 6,
  verifying = false,
  error,
  onChangeCode,
  onResend,
  onClose,
}: VerificationModalProps) {
  const inputRef = useRef<RNTextInput>(null);

  // Focus the hidden input (and raise the keyboard) once the sheet is shown.
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => inputRef.current?.focus(), 250);
      return () => clearTimeout(timer);
    }
  }, [visible]);

  const digits = Array.from({ length: codeLength }, (_, i) => code[i] ?? "");

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      {/* Dimmed backdrop — tapping it closes the sheet */}
      <Pressable className="flex-1 bg-black/40" onPress={onClose} />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View className="rounded-t-3xl bg-background px-6 pb-10 pt-5 web:mx-auto web:w-full web:max-w-105">
          {/* Grabber */}
          <View className="mb-5 h-1.5 w-12 self-center rounded-full bg-border" />

          <View className="mb-5 items-center">
            <View className="mb-4 h-14 w-14 items-center justify-center rounded-full bg-surface">
              <Ionicons name="mail-outline" size={26} color="#6C4EF5" />
            </View>
            <Text className="heading-2 text-foreground">Check your email</Text>
            <Text className="body-md mt-2 text-center text-muted-foreground">
              We sent a {codeLength}-digit verification code to{"\n"}
              <Text className="body-md font-semibold text-foreground">
                {email || "your email"}
              </Text>
            </Text>
          </View>

          {/* Code boxes. The real text lives in a single hidden input so the
              number pad drives all the cells at once. */}
          <Pressable
            className="flex-row justify-between"
            onPress={() => inputRef.current?.focus()}
          >
            {digits.map((digit, i) => {
              const isActive = i === code.length;
              return (
                <View
                  key={i}
                  className={`h-14 w-12 items-center justify-center rounded-2xl border ${
                    digit || isActive ? "border-primary" : "border-border"
                  } bg-surface`}
                >
                  <Text className="heading-2 text-foreground">{digit}</Text>
                </View>
              );
            })}
          </Pressable>

          <RNTextInput
            ref={inputRef}
            value={code}
            onChangeText={(text) =>
              onChangeCode(text.replace(/[^0-9]/g, "").slice(0, codeLength))
            }
            keyboardType="number-pad"
            maxLength={codeLength}
            editable={!verifying}
            // Visually hidden but still focusable / driving the keyboard.
            style={{ position: "absolute", width: 1, height: 1, opacity: 0 }}
          />

          {/* Verifying spinner / error feedback */}
          {verifying ? (
            <View className="mt-5 flex-row items-center justify-center gap-2">
              <ActivityIndicator size="small" color="#6C4EF5" />
              <Text className="body-sm text-muted-foreground">Verifying…</Text>
            </View>
          ) : error ? (
            <Text className="body-sm mt-5 text-center text-error">{error}</Text>
          ) : null}

          <Text className="body-sm mt-6 text-center text-muted-foreground">
            Didn&apos;t get the code?{" "}
            <Text
              className="body-sm font-semibold text-primary"
              onPress={onResend}
            >
              Resend
            </Text>
          </Text>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
