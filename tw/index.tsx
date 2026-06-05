/**
 * Tailwind-enabled component wrappers.
 *
 * With NativeWind v5 + react-native-css, the `className` prop is NOT understood
 * by the raw react-native / expo-image components on native — it only works on
 * web. To make Tailwind classes apply on iOS and Android we wrap each component
 * with react-native-css's `useCssElement`, which maps `className` -> `style`.
 *
 * `useCssElement` is imported from the package ROOT ("react-native-css") on
 * purpose: the root has platform resolution (runtime.native.js vs the web
 * runtime), so Metro picks the right implementation per platform. Importing
 * from "react-native-css/native" would force the native runtime into the web
 * bundle and crash with "PlatformColor is not a function".
 *
 * Import UI primitives from this module instead of from "react-native" /
 * "expo-image" so styles work on every platform.
 */
import React from "react";
import {
  View as RNView,
  Text as RNText,
  Pressable as RNPressable,
  ScrollView as RNScrollView,
  TextInput as RNTextInput,
} from "react-native";
import { Image as ExpoImage } from "expo-image";
import { Link as RouterLink } from "expo-router";
import { useCssElement } from "react-native-css";

export const View = (
  props: React.ComponentProps<typeof RNView> & { className?: string }
) => useCssElement(RNView, props, { className: "style" });
View.displayName = "CSS(View)";

export const Text = (
  props: React.ComponentProps<typeof RNText> & { className?: string }
) => useCssElement(RNText, props, { className: "style" });
Text.displayName = "CSS(Text)";

export const Pressable = (
  props: React.ComponentProps<typeof RNPressable> & { className?: string }
) => useCssElement(RNPressable, props, { className: "style" });
Pressable.displayName = "CSS(Pressable)";

export const ScrollView = (
  props: React.ComponentProps<typeof RNScrollView> & {
    className?: string;
    contentContainerClassName?: string;
  }
) =>
  useCssElement(RNScrollView, props, {
    className: "style",
    contentContainerClassName: "contentContainerStyle",
  });
ScrollView.displayName = "CSS(ScrollView)";

export const TextInput = (
  props: React.ComponentProps<typeof RNTextInput> & { className?: string }
) => useCssElement(RNTextInput, props, { className: "style" });
TextInput.displayName = "CSS(TextInput)";

// expo-image with className support.
export const Image = (
  props: React.ComponentProps<typeof ExpoImage> & { className?: string }
) => useCssElement(ExpoImage, props, { className: "style" });
Image.displayName = "CSS(Image)";

// expo-router <Link> with className support.
export const Link = (
  props: React.ComponentProps<typeof RouterLink> & { className?: string }
) => useCssElement(RouterLink, props, { className: "style" });
Link.displayName = "CSS(Link)";
