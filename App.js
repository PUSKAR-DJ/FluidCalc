import React, { useState } from 'react';
import { StyleSheet, View, SafeAreaView, Pressable, Text, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { themes } from './src/styles/themes';
import { useCalculator } from './src/hooks/useCalculator';
import { Display } from './src/components/Display';
import { Keypad } from './src/components/Keypad';
import { ThemeSelector } from './src/components/ThemeSelector';
import { HistoryDrawer } from './src/components/HistoryDrawer';

export default function App() {
  const [activeTheme, setActiveTheme] = useState(themes.obsidian);
  const [isThemePanelVisible, setIsThemePanelVisible] = useState(false);
  const [isScientific, setIsScientific] = useState(false);
  const [isHistoryVisible, setIsHistoryVisible] = useState(false);

  const {
    displayValue,
    equation,
    isAllClear,
    history,
    handleNumber,
    handleDecimal,
    handleOperator,
    handleEqual,
    handlePercent,
    handleSign,
    handleClear,
    handleAllClear,
    handleBackspace,
    handleUnaryOperator,
    handleConstant,
    handleRecallHistory,
    handleClearHistory,
  } = useCalculator();

  const handleKeyPress = (action, text, type) => {
    switch (action) {
      case 'clear':
        if (isAllClear) {
          handleAllClear();
        } else {
          handleClear();
        }
        break;
      case 'sign':
        handleSign();
        break;
      case 'percent':
        handlePercent();
        break;
      case 'decimal':
        handleDecimal();
        break;
      case 'openBracket':
        handleBracket('(');
        break;
      case 'closeBracket':
        handleBracket(')');
        break;
      case 'equal':
        handleEqual();
        break;
      case 'backspace':
        handleBackspace();
        break;
      case 'add':
        handleOperator('+');
        break;
      case 'subtract':
        handleOperator('-');
        break;
      case 'multiply':
        handleOperator('×');
        break;
      case 'divide':
        handleOperator('÷');
        break;
      case 'power':
        handleOperator('^');
        break;
      case 'pi':
      case 'e':
        handleConstant(action);
        break;
      // Handles all unary functions (sin, cos, tan, log, ln, sqr, sqrt, recip, fact, pow10, exp, abs, rand)
      case 'sin':
      case 'cos':
      case 'tan':
      case 'ln':
      case 'log':
      case 'sqr':
      case 'sqrt':
      case 'recip':
      case 'fact':
      case 'pow10':
      case 'exp':
      case 'abs':
      case 'rand':
        handleUnaryOperator(action);
        break;
      default:
        if (type === 'number') {
          handleNumber(text);
        }
        break;
    }
  };

  return (
    <View style={styles.outerContainer}>
      <StatusBar style={activeTheme.statusBar} />
      
      <LinearGradient
        colors={activeTheme.colors}
        style={styles.gradientBg}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <SafeAreaView style={styles.safeArea}>
          {/* Header Bar */}
          <View style={styles.header}>
            <Text style={[styles.brandText, { color: activeTheme.display }]}>
              FLUID<Text style={{ fontWeight: '300', opacity: 0.6 }}>CALC</Text>
            </Text>
            
            <View style={styles.actions}>
              {/* History Toggle */}
              <Pressable 
                onPress={() => setIsHistoryVisible(true)}
                style={({ pressed }) => [
                  styles.headerButton,
                  { 
                    backgroundColor: pressed 
                      ? 'rgba(255, 255, 255, 0.2)' 
                      : 'rgba(255, 255, 255, 0.08)'
                  }
                ]}
              >
                <Ionicons 
                  name="time-outline" 
                  size={20} 
                  color={activeTheme.display} 
                />
              </Pressable>

              {/* Scientific Mode Toggle */}
              <Pressable 
                onPress={() => setIsScientific(!isScientific)}
                style={({ pressed }) => [
                  styles.headerButton,
                  isScientific && styles.activeButtonColor,
                  { 
                    backgroundColor: pressed 
                      ? 'rgba(255, 255, 255, 0.25)' 
                      : isScientific ? 'rgba(255, 255, 255, 0.18)' : 'rgba(255, 255, 255, 0.08)'
                  }
                ]}
              >
                <Text style={[styles.sciText, { color: activeTheme.display }]}>
                  {isScientific ? '123' : 'SCI'}
                </Text>
              </Pressable>

              {/* Background Theme Selector Toggle */}
              <Pressable 
                onPress={() => setIsThemePanelVisible(true)}
                style={({ pressed }) => [
                  styles.headerButton,
                  { 
                    backgroundColor: pressed 
                      ? 'rgba(255, 255, 255, 0.2)' 
                      : 'rgba(255, 255, 255, 0.08)'
                  }
                ]}
              >
                <Ionicons 
                  name="color-palette-outline" 
                  size={20} 
                  color={activeTheme.display} 
                />
              </Pressable>
            </View>
          </View>

          {/* Core Calculator Wrapper */}
          <View style={styles.content}>
            {/* Value Display */}
            <Display
              value={displayValue}
              equation={equation}
              theme={activeTheme}
              onSwipeBackspace={handleBackspace}
            />

            {/* Keys Keypad */}
            <Keypad
              theme={activeTheme}
              isAllClear={isAllClear}
              onButtonPress={handleKeyPress}
              isScientific={isScientific}
            />
          </View>
        </SafeAreaView>

        {/* Customizable background selector */}
        <ThemeSelector
          activeTheme={activeTheme}
          onSelectTheme={setActiveTheme}
          isVisible={isThemePanelVisible}
          onClose={() => setIsThemePanelVisible(false)}
        />

        {/* Calculation History Drawer */}
        <HistoryDrawer
          history={history}
          onRecall={handleRecallHistory}
          onClear={handleClearHistory}
          isVisible={isHistoryVisible}
          onClose={() => setIsHistoryVisible(false)}
          theme={activeTheme}
        />
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: '#000000',
  },
  gradientBg: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? 40 : 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  brandText: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 2,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  activeButtonColor: {
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
  },
  sciText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  content: {
    flex: 1,
    justifyContent: 'flex-end',
  },
});
