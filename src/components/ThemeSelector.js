import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { themes } from '../styles/themes';

export const ThemeSelector = ({ activeTheme, onSelectTheme, isVisible, onClose }) => {
  const slideAnim = useRef(new Animated.Value(0)).current; // 0 = closed, 1 = open

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: isVisible ? 1 : 0,
      useNativeDriver: true,
      tension: 50,
      friction: 8,
    }).start();
  }, [isVisible]);

  // Translate vertical slide
  const translateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [150, 0], // Slide up from bottom
  });

  // Fade animation for backdrop
  const opacity = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  if (!isVisible && slideAnim._value === 0) {
    return null;
  }

  return (
    <Animated.View style={[styles.container, { transform: [{ translateY }] }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: activeTheme.display }]}>Choose Background</Text>
        <Pressable onPress={onClose} style={styles.closeButton}>
          <Text style={[styles.closeText, { color: activeTheme.display }]}>Done</Text>
        </Pressable>
      </View>
      
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {Object.values(themes).map((themeOption) => {
          const isSelected = activeTheme.id === themeOption.id;
          
          return (
            <Pressable
              key={themeOption.id}
              onPress={() => onSelectTheme(themeOption)}
              style={styles.themeCard}
            >
              <LinearGradient
                colors={themeOption.colors}
                style={[
                  styles.previewCircle,
                  isSelected && styles.selectedCircle,
                  isSelected && { borderColor: themeOption.display }
                ]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              />
              <Text 
                style={[
                  styles.themeName, 
                  { color: activeTheme.display },
                  isSelected && styles.selectedThemeName
                ]}
              >
                {themeOption.name}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)', // semi-transparent backdrop for glass look
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 16,
    paddingBottom: 32,
    borderTopWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    zIndex: 1000,
    // Add shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  closeButton: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  closeText: {
    fontSize: 14,
    fontWeight: '500',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  themeCard: {
    alignItems: 'center',
    marginHorizontal: 12,
  },
  previewCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: 'transparent',
    marginBottom: 8,
    // circular shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  selectedCircle: {
    borderWidth: 3,
    transform: [{ scale: 1.08 }],
  },
  themeName: {
    fontSize: 12,
    fontWeight: '400',
    opacity: 0.7,
  },
  selectedThemeName: {
    fontWeight: '600',
    opacity: 1,
  },
});
