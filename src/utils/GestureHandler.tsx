import React from 'react';
import { DimensionValue, I18nManager, Platform, View } from 'react-native';
import {
  GestureHandlerRootView,
  GestureDetector,
  Gesture,
  Directions,
  TouchableWithoutFeedback,
} from 'react-native-gesture-handler';
import type { ReaderPanEvent } from '../types';

interface Props {
  width?: DimensionValue;
  height?: DimensionValue;
  onSingleTap: () => void;
  onDoubleTap: () => void;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  onSwipeUp: () => void;
  onSwipeDown: () => void;
  onLongPress: () => void;
  enableSwipe?: boolean;
  onPanBegin?: () => void;
  onPanUpdate?: (event: ReaderPanEvent) => void;
  onPanEnd?: (event: ReaderPanEvent) => void;
  children: React.ReactNode;
}

/** Slightly forgiving horizontal page-turn detection (vs strict Fling). */
const SWIPE_DISTANCE = 36;
const SWIPE_VELOCITY = 420;

export function GestureHandler({
  width = '100%',
  height = '100%',
  onSingleTap,
  onDoubleTap,
  onSwipeLeft,
  onSwipeRight,
  onSwipeUp,
  onSwipeDown,
  onLongPress,
  enableSwipe = true,
  onPanBegin,
  onPanUpdate,
  onPanEnd,
  children,
}: Props) {
  const singleTap = Gesture.Tap()
    .runOnJS(true)
    .maxDuration(250)
    .cancelsTouchesInView(false)
    .onStart(onSingleTap);

  const doubleTap = Gesture.Tap()
    .runOnJS(true)
    .maxDuration(250)
    .numberOfTaps(2)
    .cancelsTouchesInView(false)
    .onStart(onDoubleTap);

  const longPress = Gesture.LongPress()
    .runOnJS(true)
    .cancelsTouchesInView(false)
    .onStart(onLongPress);

  // Pan accepts slower / slightly diagonal swipes; failOffsetY keeps the cone wide.
  // .enabled(enableSwipe) keeps the native tree stable — swapping wrappers remounts
  // the WebView and flashes epubjs "Opening".
  const swipeHorizontal = Gesture.Pan()
    .enabled(enableSwipe)
    .runOnJS(true)
    .activeOffsetX([-10, 10])
    .failOffsetY([-110, 110])
    .onBegin(() => {
      onPanBegin?.();
    })
    .onUpdate((e) => {
      onPanUpdate?.({
        translationX: e.translationX,
        translationY: e.translationY,
        velocityX: e.velocityX,
        x: e.x,
        y: e.y,
        absoluteX: e.absoluteX,
        absoluteY: e.absoluteY,
      });
    })
    .onEnd((e) => {
      const { translationX, translationY, velocityX, x, y } = e;
      onPanEnd?.({
        translationX,
        translationY,
        velocityX,
        x,
        y,
        absoluteX: e.absoluteX,
        absoluteY: e.absoluteY,
      });
      const absX = Math.abs(translationX);
      const absY = Math.abs(translationY);
      if (absX < 16 && Math.abs(velocityX) < SWIPE_VELOCITY) return;
      if (absY > absX * 1.4 && Math.abs(velocityX) < SWIPE_VELOCITY * 1.15) {
        return;
      }
      const toLeft =
        translationX <= -SWIPE_DISTANCE || velocityX <= -SWIPE_VELOCITY;
      const toRight =
        translationX >= SWIPE_DISTANCE || velocityX >= SWIPE_VELOCITY;
      if (toLeft) {
        if (I18nManager.isRTL) onSwipeRight();
        else onSwipeLeft();
      } else if (toRight) {
        if (I18nManager.isRTL) onSwipeLeft();
        else onSwipeRight();
      }
    })
    .onFinalize((e, success) => {
      // Android often finalizes with success=false after a real pan. Pass through
      // real translation so an external flip UI can still commit.
      if (!success) {
        onPanEnd?.({
          translationX: e.translationX,
          translationY: e.translationY,
          velocityX: e.velocityX,
          x: e.x,
          y: e.y,
          absoluteX: e.absoluteX,
          absoluteY: e.absoluteY,
          cancelled: true,
        });
      }
    });

  const swipeUp = Gesture.Fling()
    .runOnJS(true)
    .direction(Directions.UP)
    .onStart(onSwipeUp);

  const swipeDown = Gesture.Fling()
    .runOnJS(true)
    .direction(Directions.DOWN)
    .onStart(onSwipeDown);

  let lastTap: number | null = null;
  let timer: NodeJS.Timeout;

  const handleDoubleTap = () => {
    if (lastTap) {
      onDoubleTap();
      clearTimeout(timer);
      lastTap = null;
    } else {
      lastTap = Date.now();
      timer = setTimeout(() => {
        onSingleTap();
        lastTap = null;
        clearTimeout(timer);
      }, 500);
    }
  };

  const activeGesture = enableSwipe
    ? Gesture.Exclusive(
        swipeHorizontal,
        swipeUp,
        swipeDown,
        longPress,
        doubleTap,
        singleTap
      )
    : Gesture.Exclusive(longPress, doubleTap, singleTap);

  if (Platform.OS === 'ios') {
    return (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <GestureDetector gesture={activeGesture}>
          <TouchableWithoutFeedback
            style={{ width, height }}
            onPress={() => Platform.OS === 'ios' && handleDoubleTap()}
            onLongPress={() => Platform.OS === 'ios' && onLongPress()}
          >
            {children}
          </TouchableWithoutFeedback>
        </GestureDetector>
      </GestureHandlerRootView>
    );
  }
  // Always keep GestureHandlerRootView → GestureDetector → View so toggling
  // enableSwipe (overlay mode, selection lock) does not remount the WebView.
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <GestureDetector gesture={activeGesture}>
        <View style={{ width, height }}>{children}</View>
      </GestureDetector>
    </GestureHandlerRootView>
  );
}
