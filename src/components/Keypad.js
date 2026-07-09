import React, { useRef } from 'react';
import { View, Pressable, Animated, Text, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const SPACING = 10;
const CONTAINER_PADDING = 16;
const AVAILABLE_WIDTH = width - CONTAINER_PADDING * 2;

const CalcButton = ({ text, type, theme, onPress, isDoubleWidth, buttonSize }) => {
  const scaleValue = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 0.90,
      useNativeDriver: true,
      speed: 40,
      bounciness: 4,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleValue, {
      toValue: 1.0,
      useNativeDriver: true,
      speed: 40,
      bounciness: 4,
    }).start();
  };

  let bg, textCol;
  if (type === 'number') {
    bg = theme.keypad.numberBg;
    textCol = theme.keypad.numberText;
  } else if (type === 'operator') {
    bg = theme.keypad.operatorBg;
    textCol = theme.keypad.operatorText;
  } else if (type === 'scientific') {
    bg = theme.id === 'nordic' ? 'rgba(74, 144, 226, 0.15)' : 'rgba(255, 255, 255, 0.12)';
    textCol = theme.id === 'nordic' ? '#4a90e2' : theme.display;
  } else {
    bg = theme.keypad.actionBg;
    textCol = theme.keypad.actionText;
  }

  const getFontSize = (txt) => {
    if (txt.length > 3) return 14;
    if (txt.length > 2) return 18;
    return 24;
  };

  return (
    <Pressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={onPress}
      style={{
        width: isDoubleWidth ? buttonSize * 2 + SPACING : buttonSize,
        height: buttonSize,
      }}
    >
      <Animated.View
        style={[
          styles.button,
          {
            backgroundColor: bg,
            transform: [{ scale: scaleValue }],
            height: buttonSize,
            borderRadius: buttonSize * 0.3,
          },
          isDoubleWidth && styles.doubleWidthButton,
          theme.id === 'nordic' && styles.nordicShadow,
        ]}
      >
        <Text 
          style={[
            styles.buttonText, 
            { 
              color: textCol,
              fontSize: getFontSize(text),
            },
            (type === 'action' || type === 'scientific') && styles.semiboldText,
          ]}
        >
          {text}
        </Text>
      </Animated.View>
    </Pressable>
  );
};

export const Keypad = ({ theme, isAllClear, onButtonPress, isScientific }) => {
  const COLS = isScientific ? 5 : 4;
  const buttonSize = (AVAILABLE_WIDTH - (COLS - 1) * SPACING) / COLS;

  const standardRows = [
    [
      { text: isAllClear ? 'AC' : 'C', type: 'action', action: 'clear' },
      { text: '+/-', type: 'action', action: 'sign' },
      { text: '%', type: 'action', action: 'percent' },
      { text: '÷', type: 'operator', action: 'divide' },
    ],
    [
      { text: '7', type: 'number', action: '7' },
      { text: '8', type: 'number', action: '8' },
      { text: '9', type: 'number', action: '9' },
      { text: '×', type: 'operator', action: 'multiply' },
    ],
    [
      { text: '4', type: 'number', action: '4' },
      { text: '5', type: 'number', action: '5' },
      { text: '6', type: 'number', action: '6' },
      { text: '-', type: 'operator', action: 'subtract' },
    ],
    [
      { text: '1', type: 'number', action: '1' },
      { text: '2', type: 'number', action: '2' },
      { text: '3', type: 'number', action: '3' },
      { text: '+', type: 'operator', action: 'add' },
    ],
    [
      { text: '0', type: 'number', action: '0' },
      { text: '.', type: 'number', action: 'decimal' },
      { text: '⌫', type: 'action', action: 'backspace' },
      { text: '=', type: 'operator', action: 'equal' },
    ],
  ];

  const scientificRows = [
    [
      { text: 'sin', type: 'scientific', action: 'sin' },
      { text: 'cos', type: 'scientific', action: 'cos' },
      { text: 'tan', type: 'scientific', action: 'tan' },
      { text: 'ln', type: 'scientific', action: 'ln' },
      { text: 'log', type: 'scientific', action: 'log' },
    ],
    [
      { text: 'π', type: 'scientific', action: 'pi' },
      { text: 'e', type: 'scientific', action: 'e' },
      { text: 'x²', type: 'scientific', action: 'sqr' },
      { text: 'xʸ', type: 'scientific', action: 'power' },
      { text: '√', type: 'scientific', action: 'sqrt' },
    ],
    [
      { text: '1/x', type: 'scientific', action: 'recip' },
      { text: isAllClear ? 'AC' : 'C', type: 'action', action: 'clear' },
      { text: '⌫', type: 'action', action: 'backspace' },
      { text: '%', type: 'action', action: 'percent' },
      { text: '÷', type: 'operator', action: 'divide' },
    ],
    [
      { text: 'x!', type: 'scientific', action: 'fact' },
      { text: '7', type: 'number', action: '7' },
      { text: '8', type: 'number', action: '8' },
      { text: '9', type: 'number', action: '9' },
      { text: '×', type: 'operator', action: 'multiply' },
    ],
    [
      { text: '(', type: 'scientific', action: 'openBracket' },
      { text: '4', type: 'number', action: '4' },
      { text: '5', type: 'number', action: '5' },
      { text: '6', type: 'number', action: '6' },
      { text: '-', type: 'operator', action: 'subtract' },
    ],
    [
      { text: ')', type: 'scientific', action: 'closeBracket' },
      { text: '1', type: 'number', action: '1' },
      { text: '2', type: 'number', action: '2' },
      { text: '3', type: 'number', action: '3' },
      { text: '+', type: 'operator', action: 'add' },
    ],
    [
      { text: 'abs', type: 'scientific', action: 'abs' },
      { text: '+/-', type: 'action', action: 'sign' },
      { text: '0', type: 'number', action: '0' },
      { text: '.', type: 'number', action: 'decimal' },
      { text: '=', type: 'operator', action: 'equal' },
    ],
  ];

  const currentRows = isScientific ? scientificRows : standardRows;

  const handlePress = (btn) => {
    onButtonPress(btn.action, btn.text, btn.type);
  };

  return (
    <View style={styles.grid}>
      {currentRows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((btn, btnIndex) => (
            <CalcButton
              key={btnIndex}
              text={btn.text}
              type={btn.type}
              theme={theme}
              isDoubleWidth={!isScientific && btn.isDoubleWidth}
              buttonSize={buttonSize}
              onPress={() => handlePress(btn)}
            />
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    width: '100%',
    paddingHorizontal: CONTAINER_PADDING,
    paddingBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING,
  },
  button: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.04)',
  },
  doubleWidthButton: {
    alignItems: 'flex-start',
    paddingLeft: 28,
  },
  buttonText: {
    fontWeight: '400',
    fontFamily: 'System',
  },
  semiboldText: {
    fontWeight: '600',
  },
  nordicShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1.5 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 1.5,
    borderColor: 'rgba(0, 0, 0, 0.01)',
  },
});
