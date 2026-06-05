import { SafeAreaView } from "react-native-safe-area-context";
import AuthForm from "../components/AuthForm";

export default function SignIn() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <AuthForm mode="sign-in" />
    </SafeAreaView>
  );
}
