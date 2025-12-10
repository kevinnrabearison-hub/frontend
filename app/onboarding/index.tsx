import { StyleSheet, View, useWindowDimensions } from 'react-native';
import React, { useState } from 'react';
import data from '../onboarding/data/data';
import RenderItem from '../onboarding/RenderItem';
import Animated, {
  clamp,
  runOnJS,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Button from '../onboarding/Button';
import Background from '../onboarding/Background';
import Circle from '../onboarding/Circle';
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';

export default function OnboardingScreenCuberto() {
  const x = useSharedValue(0);
  const context = useSharedValue(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const { width: SCREEN_WIDTH } = useWindowDimensions();

  const translateXStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }],
  }));

  useAnimatedReaction(
    () => Math.floor(Math.abs(x.value / SCREEN_WIDTH)),
    (current, prev) => {
      if (current !== prev) {
        runOnJS(setCurrentIndex)(current);
      }
    }
  );

  const panGesture = Gesture.Pan()
    .onBegin(() => {
      context.value = Math.abs(x.value);
    })
    .onUpdate(e => {
      const clampValue = clamp(
        context.value - e.translationX,
        0,
        2 * SCREEN_WIDTH
      );
      x.value = -clampValue;
    })
    .onEnd(e => {
      const isSwipeLeft = e.translationX < 0;
      const isSwipeRight = e.translationX > 0;
      const validLeft = context.value < 2 * SCREEN_WIDTH && currentIndex <= 1;
      const validRight = context.value > 0;
      let target;

      if (isSwipeLeft && validLeft) {
        target =
          e.translationX < -SCREEN_WIDTH / 2 || e.velocityX < -500
            ? currentIndex + 1
            : currentIndex;
      } else if (isSwipeRight && validRight) {
        target =
          e.translationX > SCREEN_WIDTH / 2 || e.velocityX > 500
            ? currentIndex
            : currentIndex + 1;
      }

      if (target !== undefined) {
        x.value = withTiming(-SCREEN_WIDTH * target, { duration: 500 });
      }
    });

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={styles.container}>
        <Circle data={data} screenWidth={SCREEN_WIDTH} x={x} />
        <Background data={data} screenWidth={SCREEN_WIDTH} x={x} />

        <GestureDetector gesture={panGesture}>
          <Animated.View
            style={[
              styles.listContainer,
              { width: data.length * SCREEN_WIDTH },
              translateXStyle,
            ]}
          >
            {data.map((item, index) => (
              <RenderItem item={item} index={index} x={x} key={index} />
            ))}
          </Animated.View>
        </GestureDetector>

        <Button
          data={data}
          x={x}
          screenWidth={SCREEN_WIDTH}
          currentIndex={currentIndex}
        />
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  listContainer: {
    flex: 1,
    flexDirection: 'row',
    zIndex: 9999999,
  },
});
