import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FONTS } from '@/constants/fonts';

interface CampaignCardProps {
  title: string;
  streams: number;
  goal: number;
  artworkUrl: string;
  rank: number;
}

const CampaignCard: React.FC<CampaignCardProps> = ({ title, streams, goal, artworkUrl, rank }) => {
  const progress = Math.min((streams / goal) * 100, 100);

  return (
    <Pressable style={styles.container}>
      <Image source={{ uri: artworkUrl }} style={styles.artwork} />
      
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={1}>{title}</Text>
          <View style={styles.rankContainer}>
            <Ionicons name="trophy" size={12} color="#ffd700" />
            <Text style={styles.rankText}>#{rank}</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <Text style={styles.statText}>{streams.toLocaleString()} / {goal.toLocaleString()} streams</Text>
          <Text style={styles.percentageText}>{Math.round(progress)}%</Text>
        </View>

        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  artwork: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 16,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    color: '#fff',
    fontSize: 16,
    fontFamily: FONTS.SEMIBOLD,
    flex: 1,
    marginRight: 8,
  },
  rankContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  rankText: {
    color: '#ffd700',
    fontSize: 12,
    fontFamily: FONTS.BOLD,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  statText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 12,
    fontFamily: FONTS.REGULAR,
  },
  percentageText: {
    color: '#00b8a9',
    fontSize: 12,
    fontFamily: FONTS.BOLD,
  },
  progressBarBg: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#00b8a9',
    borderRadius: 2,
  },
});

export default CampaignCard;
