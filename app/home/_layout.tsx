import { Stack } from "expo-router";
import { useSharedValue } from "react-native-reanimated";
import Drawer from "../../components/Drawer";
import Overlay from "../../components/Overlay";

export default function HomeLayout() {
  const active = useSharedValue(false);

  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="MyProfile" />
        <Stack.Screen name="Contacts" />
        <Stack.Screen name="Calls" />
        <Stack.Screen name="Settings" />
      </Stack>

      <Overlay active={active} />
      <Drawer active={active} />
    </>
  );
}
