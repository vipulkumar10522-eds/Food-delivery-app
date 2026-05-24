import React from 'react';

import {
  TouchableOpacity,
  Text,
  StyleSheet
} from 'react-native';

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

export default function CustomButton({
  title,
  onPress
}) {

  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  return (

    <Animated.View style={animatedStyle}>

      <TouchableOpacity
        style={styles.button}

        onPressIn={() => {
          scale.value = withSpring(0.95);
        }}

        onPressOut={() => {
          scale.value = withSpring(1);
        }}

        onPress={onPress}
      >

        <Text style={styles.buttonText}>
          {title}
        </Text>

      </TouchableOpacity>

    </Animated.View>

  );
}

const styles = StyleSheet.create({

  button: {
    backgroundColor: '#ff6600',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

});