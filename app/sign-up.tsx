import { SafeAreaView } from "react-native-safe-area-context";
import AuthForm from "../components/AuthForm";

export default function SignUp() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <AuthForm mode="sign-up" />
    </SafeAreaView>
  );
}
