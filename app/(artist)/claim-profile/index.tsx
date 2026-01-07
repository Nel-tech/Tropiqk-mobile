import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  SafeAreaView, 
  ScrollView, 
  Platform, 
  StatusBar,
  Image,
  Dimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useRouter } from 'expo-router';
import { FONTS } from '@/constants/fonts';

// Mock Data for Search Results
const MOCK_RESULTS = [
  { id: '1', name: 'The Midnight', followers: '450k', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=200&auto=format&fit=crop' },
  { id: '2', name: 'Neon Vines', followers: '125k', avatar: 'https://images.unsplash.com/photo-1493229195762-527443bf41fc?q=80&w=200&auto=format&fit=crop' },
  { id: '3', name: 'Retro City', followers: '89k', avatar: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=200&auto=format&fit=crop' },
  { id: '4', name: 'Synthwave Dreams', followers: '45k', avatar: 'https://images.unsplash.com/photo-1493229195762-527443bf41fc?q=80&w=200&auto=format&fit=crop' },
];

export default function ClaimProfileScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isFocused, setIsFocused] = useState(false);

  // Filter results based on search mock logic (for demo show all if empty or match)
  const results = searchQuery.length > 0 ? MOCK_RESULTS : [];

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>Welcome! Claim Your Artist Profile</Text>
          <Text style={styles.subtitle}>
            Search for your official artist name on Spotify to get started
          </Text>
        </View>

        {/* Search Bar */}
        <View style={[styles.searchContainer, isFocused && styles.searchContainerFocused]}>
          <Ionicons name="musical-note" size={20} color={isFocused ? "#00b8a9" : "rgba(255,255,255,0.4)"} />
          <TextInput
            style={styles.input}
            placeholder="Search artist name..."
            placeholderTextColor="rgba(255,255,255,0.4)"
            value={searchQuery}
            onChangeText={setSearchQuery}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            autoCapitalize="words"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color="rgba(255,255,255,0.4)" />
            </TouchableOpacity>
          )}
        </View>

        {/* Results List */}
        <ScrollView style={styles.resultsList} contentContainerStyle={{ paddingBottom: 20 }}>
          {results.map((artist) => {
            const isSelected = selectedId === artist.id;
            return (
              <TouchableOpacity
                key={artist.id}
                style={[styles.resultCard, isSelected && styles.resultCardSelected]}
                onPress={() => setSelectedId(artist.id)}
                activeOpacity={0.7}
              >
                <View style={styles.cardLeft}>
                  <Image source={{ uri: artist.avatar }} style={styles.avatar} />
                  <View>
                    <Text style={styles.artistName}>{artist.name}</Text>
                    <Text style={styles.followersText}>{artist.followers} followers</Text>
                  </View>
                </View>

                <TouchableOpacity 
                  style={[styles.selectButton, isSelected && styles.selectButtonActive]}
                  onPress={() => setSelectedId(artist.id)}
                >
                  <Text style={[styles.selectButtonText, isSelected && styles.selectButtonTextActive]}>
                    {isSelected ? 'Selected' : 'Select'}
                  </Text>
                </TouchableOpacity>
              </TouchableOpacity>
            )
          })}
        </ScrollView>
      </View>

      {/* Footer / Continue Button */}
      <View style={styles.footer}>
        <Text style={styles.hintText}>We'll pull your tracks and details automatically</Text>
        <TouchableOpacity
          style={[styles.continueButtonContainer, !selectedId && styles.disabledButton]}
          disabled={!selectedId}
          onPress={() => router.push('/(artist)/dashboard')}
        >
          <LinearGradient
            colors={selectedId ? ['#00b8a9', '#009d91'] : ['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.1)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.continueButton}
          >
            <Text style={[styles.continueButtonText, !selectedId && styles.disabledButtonText]}>
              Continue to Dashboard
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#06392f',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    marginBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  titleSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontFamily: FONTS.BOLD,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: FONTS.REGULAR,
    color: 'rgba(255,255,255,0.6)',
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: '80%',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: 'transparent',
    marginBottom: 24,
  },
  searchContainerFocused: {
    borderColor: '#00b8a9',
    backgroundColor: 'rgba(0, 184, 169, 0.05)',
  },
  input: {
    flex: 1,
    color: '#fff',
    fontFamily: FONTS.MEDIUM,
    fontSize: 16,
    marginLeft: 10,
  },
  resultsList: {
    flex: 1,
  },
  resultCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  resultCardSelected: {
    borderColor: '#00b8a9',
    backgroundColor: 'rgba(0, 184, 169, 0.05)',
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  artistName: {
    fontSize: 16,
    fontFamily: FONTS.SEMIBOLD,
    color: '#fff',
    marginBottom: 2,
  },
  followersText: {
    fontSize: 12,
    fontFamily: FONTS.REGULAR,
    color: 'rgba(255,255,255,0.5)',
  },
  selectButton: {
    backgroundColor: 'transparent',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#00b8a9',
  },
  selectButtonActive: {
    backgroundColor: '#00b8a9',
  },
  selectButtonText: {
    fontSize: 12,
    fontFamily: FONTS.BOLD,
    color: '#00b8a9',
  },
  selectButtonTextActive: {
    color: '#fff',
  },
  footer: {
    padding: 20,
    backgroundColor: '#06392f',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
  },
  hintText: {
    fontSize: 12,
    fontFamily: FONTS.REGULAR,
    color: 'rgba(255,255,255,0.5)',
    textAlign: 'center',
    marginBottom: 12,
  },
  continueButtonContainer: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#00b8a9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  disabledButton: {
    shadowOpacity: 0,
    elevation: 0,
  },
  continueButton: {
    alignItems: 'center',
    paddingVertical: 18,
  },
  continueButtonText: {
    fontSize: 16,
    fontFamily: FONTS.BOLD,
    color: '#fff',
  },
  disabledButtonText: {
    color: 'rgba(255,255,255,0.3)',
  },
});
