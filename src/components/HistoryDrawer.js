import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Animated, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { height } = Dimensions.get('window');
const DRAWER_HEIGHT = height * 0.5; // Occupies half the screen

export const HistoryDrawer = ({ history, onRecall, onClear, isVisible, onClose, theme }) => {
  const slideAnim = useRef(new Animated.Value(0)).current; // 0 = closed, 1 = open

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: isVisible ? 1 : 0,
      useNativeDriver: true,
      tension: 40,
      friction: 8,
    }).start();
  }, [isVisible]);

  const translateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [DRAWER_HEIGHT, 0],
  });

  if (!isVisible && slideAnim._value === 0) {
    return null;
  }

  return (
    <Animated.View 
      style={[
        styles.drawer, 
        { 
          height: DRAWER_HEIGHT,
          transform: [{ translateY }],
          backgroundColor: theme.id === 'nordic' ? '#ffffff' : 'rgba(20, 20, 25, 0.95)',
          borderColor: theme.id === 'nordic' ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.08)',
        }
      ]}
    >
      {/* Header bar */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.display }]}>History</Text>
        
        <View style={styles.headerActions}>
          {history.length > 0 && (
            <Pressable onPress={onClear} style={styles.iconButton}>
              <Ionicons name="trash-outline" size={20} color={theme.id === 'nordic' ? '#e74c3c' : '#ff3b30'} />
            </Pressable>
          )}
          <Pressable onPress={onClose} style={[styles.iconButton, { marginLeft: 12 }]}>
            <Ionicons name="close" size={24} color={theme.display} />
          </Pressable>
        </View>
      </View>

      {/* History scroll list */}
      <ScrollView 
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {history.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons 
              name="document-text-outline" 
              size={48} 
              color={theme.id === 'nordic' ? '#8e9eab' : 'rgba(255, 255, 255, 0.2)'} 
              style={{ marginBottom: 12 }}
            />
            <Text style={[styles.emptyText, { color: theme.formula }]}>
              No calculations yet
            </Text>
          </View>
        ) : (
          history.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => {
                onRecall(item);
                onClose();
              }}
              style={({ pressed }) => [
                styles.historyItem,
                { 
                  backgroundColor: pressed 
                    ? (theme.id === 'nordic' ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.05)')
                    : 'transparent',
                  borderBottomColor: theme.id === 'nordic' ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.05)',
                }
              ]}
            >
              <Text 
                style={[styles.itemEquation, { color: theme.formula }]} 
                numberOfLines={1} 
                ellipsizeMode="tail"
              >
                {item.equation}
              </Text>
              <Text 
                style={[styles.itemResult, { color: theme.display }]} 
                numberOfLines={1} 
                adjustsFontSizeToFit
              >
                {item.result}
              </Text>
            </Pressable>
          ))
        )}
      </ScrollView>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  drawer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    borderTopWidth: 1,
    paddingTop: 20,
    zIndex: 1100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    padding: 6,
    borderRadius: 12,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    flexGrow: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 15,
    fontWeight: '400',
  },
  historyItem: {
    paddingVertical: 14,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    alignItems: 'flex-end',
  },
  itemEquation: {
    fontSize: 14,
    fontWeight: '400',
    marginBottom: 4,
    fontFamily: 'System',
  },
  itemResult: {
    fontSize: 22,
    fontWeight: '600',
    fontFamily: 'System',
  },
});
