import { useAuth, useSignIn, useSignUp } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { Redirect, useRouter, type Href } from "expo-router";
import { useState } from "react";
import {
  Image,
  Link,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "../tw";
import VerificationModal from "./VerificationModal";
import SocialButtons from "./SocialButtons";

const mascotAuth = require("../assets/images/mascot-auth.png");

const CODE_LENGTH = 6;

type AuthFormProps = {
  mode: "sign-up" | "sign-in";
};

/**
 * Shared layout for the Sign Up and Sign In screens. The two screens are
 * visually identical; only the copy, the password field, and the submit
 * action differ — all driven by `mode`.
 *
 * Auth runs through Clerk's custom-flow hooks (`useSignUp` / `useSignIn`).
 * Sign-up always verifies the email with a 6-digit code. Sign-in completes
 * straight from email + password, and only shows the code modal when Clerk
 * asks for it (new device / MFA).
 */
export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const isSignUp = mode === "sign-up";

  const { isLoaded: authLoaded, isSignedIn } = useAuth();
  const { signUp, fetchStatus: signUpFetch } = useSignUp();
  const { signIn, fetchStatus: signInFetch } = useSignIn();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [verifying, setVerifying] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const fetching =
    submitting || signUpFetch === "fetching" || signInFetch === "fetching";

  // Already authenticated users never see the auth screens.
  if (authLoaded && isSignedIn) {
    return <Redirect href="/" />;
  }

  // Navigate to the home route once Clerk activates the session.
  const goHome = (decorateUrl: (path: string) => string) => {
    const url = decorateUrl("/");
    if (url.startsWith("http")) {
      // Web / Safari ITP — a full navigation is required.
      window.location.href = url;
    } else {
      router.replace(url as Href);
    }
  };

  const handleSubmit = async () => {
    setError(null);
    setSubmitting(true);
    try {
      if (isSignUp) {
        const { error } = await signUp.password({
          emailAddress: email,
          password,
        });
        if (error) {
          setError(readError(error));
          return;
        }
        const { error: sendError } = await signUp.verifications.sendEmailCode();
        if (sendError) {
          setError(readError(sendError));
          return;
        }
        setCode("");
        setVerifying(true);
      } else {
        const { error } = await signIn.password({
          identifier: email,
          password,
        });
        if (error) {
          setError(readError(error));
          return;
        }

        if (signIn.status === "complete") {
          await signIn.finalize({ navigate: ({ decorateUrl }) => goHome(decorateUrl) });
        } else {
          // New device / MFA — Clerk needs an email code before completing.
          const { error: sendError } = await signIn.mfa.sendEmailCode();
          if (sendError) {
            setError(readError(sendError));
            return;
          }
          setCode("");
          setVerifying(true);
        }
      }
    } catch (err) {
      setError(readError(err));
    } finally {
      setSubmitting(false);
    }
  };

  // Called by the modal once the 6th digit lands.
  const handleVerify = async (fullCode: string) => {
    setError(null);
    setSubmitting(true);
    try {
      if (isSignUp) {
        const { error } = await signUp.verifications.verifyEmailCode({
          code: fullCode,
        });
        if (error) {
          setError(readError(error));
          setCode("");
          return;
        }
        if (signUp.status === "complete") {
          await signUp.finalize({
            navigate: ({ decorateUrl }) => goHome(decorateUrl),
          });
        }
      } else {
        const { error } = await signIn.mfa.verifyEmailCode({ code: fullCode });
        if (error) {
          setError(readError(error));
          setCode("");
          return;
        }
        if (signIn.status === "complete") {
          await signIn.finalize({
            navigate: ({ decorateUrl }) => goHome(decorateUrl),
          });
        }
      }
    } catch (err) {
      setError(readError(err));
      setCode("");
    } finally {
      setSubmitting(false);
    }
  };

  const resendCode = () =>
    isSignUp
      ? signUp.verifications.sendEmailCode()
      : signIn.mfa.sendEmailCode();

  const canSubmit = email.length > 0 && password.length > 0;

  return (
    <View className="flex-1 bg-background">
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-6 pb-10 web:mx-auto web:w-full web:max-w-105"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Back button */}
        <Pressable
          onPress={() => router.back()}
          className="mt-2 h-10 w-10 items-center justify-start active:opacity-60"
          hitSlop={8}
        >
          <Ionicons name="chevron-back" size={26} color="#001132" />
        </Pressable>

        {/* Headline */}
        <Text className="heading-1 mt-2 text-foreground">
          {isSignUp ? "Create your account" : "Welcome back"}
        </Text>
        <Text className="body-lg mt-2 text-muted-foreground">
          {isSignUp
            ? "Start your language journey today ✨"
            : "Log in to continue your journey 👋"}
        </Text>

        {/* Mascot */}
        <View className=" items-center -mt-2">
          <Image
            source={mascotAuth}
            className="h-44 w-44"
            contentFit="contain"
          />
        </View>

        {/* Email field */}
        <View className="rounded-2xl border border-border bg-background px-4 -mt-8 py-2.5">
          <Text className="caption text-muted-foreground">Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="alex@gmail.com"
            placeholderTextColor="#9CA3AF"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            className="body-lg p-0 text-foreground"
          />
        </View>

        {/* Password field — required for both sign-up and sign-in */}
        <View className="mt-4 flex-row items-center rounded-2xl border border-border bg-background px-4 py-2.5">
          <View className="flex-1">
            <Text className="caption text-muted-foreground">Password</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="••••••••••"
              placeholderTextColor="#9CA3AF"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              className="body-lg p-0 text-foreground"
            />
          </View>
          <Pressable
            onPress={() => setShowPassword((s) => !s)}
            hitSlop={8}
            className="pl-3 active:opacity-60"
          >
            <Ionicons
              name={showPassword ? "eye-outline" : "eye-off-outline"}
              size={22}
              color="#6B7280"
            />
          </Pressable>
        </View>

        {/* Inline error */}
        {error && (
          <Text className="body-sm mt-3 text-error">{error}</Text>
        )}

        {/* Submit */}
        <Pressable
          onPress={handleSubmit}
          disabled={!canSubmit || fetching}
          className={`mt-5 items-center justify-center rounded-3xl bg-primary py-4 active:opacity-90 ${
            !canSubmit || fetching ? "opacity-50" : ""
          }`}
        >
          <Text className="heading-4 text-white">
            {isSignUp ? "Sign Up" : "Sign In"}
          </Text>
        </Pressable>

        {/* Divider */}
        <View className="my-6 flex-row items-center gap-3">
          <View className="h-px flex-1 bg-border" />
          <Text className="body-sm text-muted-foreground">
            or continue with
          </Text>
          <View className="h-px flex-1 bg-border" />
        </View>

        {/* Social buttons */}
        <SocialButtons mode={mode} onError={setError} />

        {/* Footer link to the opposite screen */}
        <View className="mt-8 flex-row items-center justify-center">
          <Text className="body-md text-muted-foreground">
            {isSignUp ? "Already have an account? " : "Don't have an account? "}
          </Text>
          <Link
            href={isSignUp ? "/sign-in" : "/sign-up"}
            className="body-md font-semibold text-primary"
          >
            {isSignUp ? "Log in" : "Sign up"}
          </Link>
        </View>

        {/* Required for sign-up: Clerk's bot protection renders here. */}
        <View nativeID="clerk-captcha" />
      </ScrollView>

      <VerificationModal
        visible={verifying}
        email={email}
        code={code}
        verifying={fetching}
        error={error}
        codeLength={CODE_LENGTH}
        onChangeCode={(next) => {
          setCode(next);
          if (next.length === CODE_LENGTH) handleVerify(next);
        }}
        onResend={resendCode}
        onClose={() => {
          setVerifying(false);
          setCode("");
          setError(null);
        }}
      />
    </View>
  );
}

/** Pull a human-readable message out of whatever Clerk / JS throws. */
function readError(err: unknown): string {
  if (!err) return "Something went wrong. Please try again.";
  const anyErr = err as {
    message?: string;
    longMessage?: string;
    errors?: { longMessage?: string; message?: string }[];
  };
  return (
    anyErr.errors?.[0]?.longMessage ??
    anyErr.errors?.[0]?.message ??
    anyErr.longMessage ??
    anyErr.message ??
    "Something went wrong. Please try again."
  );
}
