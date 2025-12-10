// app/onboarding/Button.tsx
import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, { Extrapolation, SharedValue, clamp, interpolate, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import Arrow from '../../assets/icons/Arrow';
import { OnboardingData } from './data/data';


type Props = {
x: SharedValue<number>;
screenWidth: number;
data: OnboardingData[];
currentIndex: number;
};


const RADIUS = 100;


const Button = ({ x, screenWidth, data, currentIndex }: Props) => {
const router = useRouter();


const AnimatedPressable = Animated.createAnimatedComponent(Pressable);


const animatedOpacityButton = useAnimatedStyle(() => {
const opacity = interpolate(Math.abs(x.value % screenWidth), [0, 40], [1, 0], Extrapolation.CLAMP);
return { opacity };
});


return (
<AnimatedPressable
style={[styles.button, animatedOpacityButton]}
onPress={() => {
if (Math.abs(x.value) % screenWidth === 0) {
const clampValue = clamp(Math.abs(x.value) + screenWidth, 0, 2 * screenWidth);
x.value = withTiming(-clampValue, { duration: 1000 });


// Dernière page → naviguer vers le Tab Navigator
if (currentIndex === 2) {
router.replace('../home');
}
}
}}
>
<Arrow stroke={data[currentIndex].backgroundColor} width={40} height={40} />
</AnimatedPressable>
);
};


export default Button;


const styles = StyleSheet.create({
button: {
zIndex: 9999999,
position: 'absolute',
width: RADIUS,
height: RADIUS,
borderRadius: RADIUS,
bottom: 100,
alignSelf: 'center',
alignItems: 'center',
justifyContent: 'center',
},
});