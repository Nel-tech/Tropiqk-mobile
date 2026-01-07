import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FONTS } from '@/constants/fonts';

interface TrackCardProps {
  title: string;
  plays: number;
  artworkUrl: string;
}

const TrackCard: React.FC<TrackCardProps> = ({ title, plays, artworkUrl }) => {
  return (
    <Pressable style={styles.container}>
      <Image source={{ uri: artworkUrl }} style={styles.artwork} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        <Text style={styles.plays}>{plays.toLocaleString()} plays</Text>
      </View>
      <Pressable style={styles.moreButton}>
        <Ionicons name="ellipsis-horizontal" size={20} color="rgba(255, 255, 255, 0.6)" />
      </Pressable>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    width: '48%',
    marginBottom: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 12,
    padding: 10,
  },
  artwork: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 8,
    marginBottom: 10,
  },
  info: {
    flex: 1,
  },
  title: {
    color: '#fff',
    fontSize: 14,
    fontFamily: FONTS.MEDIUM,
    marginBottom: 4,
  },
  plays: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 12,
    fontFamily: FONTS.REGULAR,
  },
  moreButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 12,
    padding: 4,
  },
});

export default TrackCard;
