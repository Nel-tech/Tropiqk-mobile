import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, SafeAreaView, Platform, StatusBar } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import { FONTS } from '@/constants/fonts';
import StatCard from './components/StatCard';
import CampaignCard from './components/CampaignCard';
import TrackCard from './components/TrackCard';

// Mock Data
const ARTIST_DATA = {
  name: 'Luna Ray',
  avatar: 'https://images.unsplash.com/photo-1493229195762-527443bf41fc?q=80&w=250&auto=format&fit=crop',
  balance: '2,450',
  isVerified: true,
};

const STATS_DATA = [
  { id: '1', label: 'Total Streams', value: '1.2M', icon: 'musical-notes', trend: '+12% this week', isPositive: true },
  { id: '2', label: 'Active Campaigns', value: '3', icon: 'megaphone', trend: null },
  { id: '3', label: 'Top Fans', value: '8.5k', icon: 'people', trend: '+5% this week', isPositive: true },
  { id: '4', label: 'Points Balance', value: '12.4k', icon: 'star', trend: '-2% used', isPositive: false },
];

const CAMPAIGNS_DATA = [
  { id: '1', title: 'Midnight City (Remix)', streams: 45000, goal: 50000, artwork: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=250&auto=format&fit=crop', rank: 3 },
  { id: '2', title: 'Neon Lights', streams: 12500, goal: 25000, artwork: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=250&auto=format&fit=crop', rank: 8 },
];

const TRACKS_DATA = [
  { id: '1', title: 'Midnight City (Remix)', plays: 124000, artwork: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=250&auto=format&fit=crop' },
  { id: '2', title: 'Neon Lights', plays: 89000, artwork: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=250&auto=format&fit=crop' },
  { id: '3', title: 'Summer Vibes', plays: 245000, artwork: 'https://images.unsplash.com/photo-1493229195762-527443bf41fc?q=80&w=250&auto=format&fit=crop' },
  { id: '4', title: 'Acoustic Sessions', plays: 12000, artwork: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=250&auto=format&fit=crop' },
];

export default function ArtistDashboard() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <ExpoStatusBar style="light" />
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.artistInfo}>
            <Image source={{ uri: ARTIST_DATA.avatar }} style={styles.avatar} />
            <View>
              <View style={styles.nameRow}>
                <Text style={styles.artistName}>{ARTIST_DATA.name}</Text>
                {ARTIST_DATA.isVerified && (
                  <Ionicons name="checkmark-circle" size={16} color="#00b8a9" style={{ marginLeft: 4 }} />
                )}
              </View>
              <Text style={styles.welcomeText}>Welcome back!</Text>
            </View>
          </View>
          
          <View style={styles.balanceContainer}>
            <Text style={styles.balanceLabel}>Balance</Text>
            <View style={styles.balanceRow}>
              <Ionicons name="wallet-outline" size={16} color="#00b8a9" />
              <Text style={styles.balanceValue}>${ARTIST_DATA.balance}</Text>
            </View>
          </View>
        </View>

        {/* Launch Campaign Button */}
        <TouchableOpacity style={styles.launchButton} activeOpacity={0.8}>
          <LinearGradient
            colors={['#00b8a9', '#009d91']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.launchButtonGradient}
          >
            <Ionicons name="rocket-outline" size={24} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.launchButtonText}>Launch New Campaign</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Stats Row */}
        <View style={styles.statsContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20 }}>
            {STATS_DATA.map((stat) => (
              <StatCard 
                key={stat.id}
                label={stat.label}
                value={stat.value}
                iconName={stat.icon as any}
                trend={stat.trend || undefined}
                isPositive={stat.isPositive}
              />
            ))}
          </ScrollView>
        </View>

        {/* Active Campaigns */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Active Campaigns</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See all</Text>
            </TouchableOpacity>
          </View>
          {CAMPAIGNS_DATA.map((campaign) => (
            <CampaignCard 
              key={campaign.id}
              title={campaign.title}
              streams={campaign.streams}
              goal={campaign.goal}
              artworkUrl={campaign.artwork}
              rank={campaign.rank}
            />
          ))}
        </View>

        {/* My Tracks */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Tracks</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See all</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.tracksGrid}>
            {TRACKS_DATA.map((track) => (
              <TrackCard 
                key={track.id}
                title={track.title}
                plays={track.plays}
                artworkUrl={track.artwork}
              />
            ))}
          </View>
        </View>

        <View style={{ height: 100 }} /> 
      </ScrollView>
    </SafeAreaView>
  );
}

// Helper component for gradient button
import { LinearGradient } from 'expo-linear-gradient';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#06392f',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  artistInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#00b8a9',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  artistName: {
    fontSize: 18,
    color: '#fff',
    fontFamily: FONTS.BOLD,
  },
  welcomeText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    fontFamily: FONTS.REGULAR,
  },
  balanceContainer: {
    alignItems: 'flex-end',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  balanceLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
    fontFamily: FONTS.REGULAR,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  balanceValue: {
    fontSize: 14,
    color: '#fff',
    fontFamily: FONTS.BOLD,
  },
  launchButton: {
    marginHorizontal: 20,
    marginBottom: 24,
    shadowColor: '#00b8a9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  launchButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
  },
  launchButtonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: FONTS.BOLD,
    letterSpacing: 0.5,
  },
  statsContainer: {
    marginBottom: 24,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    color: '#fff',
    fontFamily: FONTS.BOLD,
  },
  seeAllText: {
    fontSize: 14,
    color: '#00b8a9',
    fontFamily: FONTS.MEDIUM,
  },
  tracksGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
