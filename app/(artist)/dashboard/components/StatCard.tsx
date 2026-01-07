import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { FONTS } from '@/constants/fonts';

interface StatCardProps {
  label: string;
  value: string;
  iconName: keyof typeof Ionicons.glyphMap;
  trend?: string;
  isPositive?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, iconName, trend, isPositive }) => {
  return (
    <LinearGradient
      colors={['rgba(255, 255, 255, 0.05)', 'rgba(255, 255, 255, 0.02)']}
      style={styles.container}
    >
      <View style={styles.iconContainer}>
        <Ionicons name={iconName} size={20} color="#00b8a9" />
      </View>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
      {trend && (
        <View style={styles.trendContainer}>
          <Ionicons 
            name={isPositive ? "arrow-up" : "arrow-down"} 
            size={12} 
            color={isPositive ? "#00b8a9" : "#ff4d4d"} 
          />
          <Text style={[styles.trendText, { color: isPositive ? "#00b8a9" : "#ff4d4d" }]}>
            {trend}
          </Text>
        </View>
      )}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 140,
    padding: 16,
    borderRadius: 16,
    marginRight: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0, 184, 169, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  value: {
    fontSize: 20,
    color: '#fff',
    fontFamily: FONTS.BOLD,
    marginBottom: 4,
  },
  label: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    fontFamily: FONTS.REGULAR,
    marginBottom: 4,
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  trendText: {
    fontSize: 10,
    fontFamily: FONTS.MEDIUM,
  },
});

export default StatCard;
