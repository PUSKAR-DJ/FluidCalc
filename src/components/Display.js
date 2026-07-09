import React, { useRef } from 'react';
import { View, Text, StyleSheet, PanResponder } from 'react-native';

export const Display = ({ value, equation, theme, onSwipeBackspace }) => {
  // Setup PanResponder to recognize horizontal swipes
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        // Activate only on horizontal swipes, ignore vertical taps/scrolls
        return Math.abs(gestureState.dx) > 15 && Math.abs(gestureState.dy) < 10;
      },
      onPanResponderRelease: (_, gestureState) => {
        // Swipe threshold of 40px
        if (Math.abs(gestureState.dx) > 40) {
          onSwipeBackspace();
        }
      },
    })
  ).current;

  // Formatting large numbers with thousands separators
  const formatDisplay = (val) => {
    if (val === 'Error' || val.includes('e')) return val;
    
    const parts = val.split('.');
    let integerPart = parts[0];
    const decimalPart = parts.length > 1 ? '.' + parts[1] : '';

    // Add comma formatting
    integerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    
    return integerPart + decimalPart;
  };

  return (
    <View 
      style={[
        styles.container, 
        { borderColor: theme.id === 'nordic' ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.1)' }
      ]} 
      {...panResponder.panHandlers}
    >
      <Text 
        style={[styles.equationText, { color: theme.formula }]} 
        numberOfLines={1} 
        ellipsizeMode="head"
      >
        {equation || ' '}
      </Text>
      
      <Text 
        style={[styles.valueText, { color: theme.display }]}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumScaleFactor={0.5}
      >
        {formatDisplay(value)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: 28,
    paddingVertical: 20,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    borderBottomWidth: 1,
    minHeight: 160,
  },
  equationText: {
    fontSize: 18,
    fontWeight: '400',
    fontFamily: 'System',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  valueText: {
    fontSize: 64,
    fontWeight: '300',
    fontFamily: 'System',
    textAlign: 'right',
    letterSpacing: -1,
  },
});
