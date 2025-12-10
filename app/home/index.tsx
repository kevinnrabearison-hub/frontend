import { FlatList, StyleSheet } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import Header from "../../components/Header";
import Message from "../../components/Message";
import Drawer from "../../components/Drawer";
import Overlay from "../../components/Overlay";
import { message } from "../../data/data";
import { SystemBars } from "react-native-edge-to-edge";

export default function Home() {
  const active = useSharedValue(false);

  const progress = useDerivedValue(() =>
    withTiming(active.value ? 1 : 0)
  );

  const animatedStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(progress.value, [0, 1], [0, -15], Extrapolation.CLAMP);

    return {
      transform: [
        { scale: active.value ? withTiming(0.8) : withTiming(1) },
        { translateX: active.value ? withSpring(240) : withTiming(0) },
        { rotateY: `${rotateY}deg` },
      ],
      borderRadius: active.value ? withTiming(28) : withTiming(0),
    };
  });

  return (
    <>
      <Animated.View style={[styles.container, animatedStyle]}>
        <SystemBars style="light" />
        <Header active={active} />
        <FlatList
          showsVerticalScrollIndicator={false}
          data={message}
          renderItem={({ item }) => <Message item={item} />}
        />
      </Animated.View>
      <Drawer active={active} />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1d2733",
    overflow: "hidden",
    zIndex: 1,
    position: "relative",
  },
});
