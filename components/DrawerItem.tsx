import { Image, Pressable, StyleSheet, Text } from "react-native";
import { useRouter } from "expo-router";
import { DrawerListType } from "../data/data";
import { SharedValue } from "react-native-reanimated";

type Props = {
  item: DrawerListType;
  active: SharedValue<boolean>;
};

const DrawerItem = ({ item, active }: Props) => {
  const router = useRouter();

  return (
    <Pressable
      style={styles.container}
      onPress={() => {
      router.push("/home/" + item.navigate);

        active.value = false;
      }}
    >
      <Image source={item.icon} style={styles.image} />
      <Text style={styles.text}>{item.name}</Text>
    </Pressable>
  );
};

export default DrawerItem;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 20,
    paddingVertical: 16,
    alignItems: "center",
  },
  image: {
    width: 26,
    height: 26,
  },
  text: {
    fontWeight: "bold",
    color: "white",
    fontSize: 16,
  },
});
