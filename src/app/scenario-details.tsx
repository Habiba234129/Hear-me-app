// src/app/scenario-details.tsx

import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface PhraseItem {
  id: string;
  text: string;
}

const DEFAULT_PHRASES: PhraseItem[] = [
  { id: '1', text: 'Do you have a non-dairy option?' },
  { id: '2', text: 'Can I see the menu, please?' },
  { id: '3', text: 'Check, please.' },
];

export default function ScenarioDetailsScreen() {
  const router = useRouter();
  const [phrases, setPhrases] = useState<PhraseItem[]>(DEFAULT_PHRASES);

  // Add new phrase to this scenario
  const handleAddPhrase = () => {
    Alert.alert('Add Phrase', 'Custom phrase creation triggered.');
  };

  // Delete phrase
  const handleDeletePhrase = (id: string) => {
    setPhrases(phrases.filter(p => p.id !== id));
  };

  // Edit phrase
  const handleEditPhrase = (item: PhraseItem) => {
    Alert.alert('Edit Phrase', `Editing phrase: ${item.text}`);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Restaurant Scenario Details</Text>
      </View>

      <Text style={styles.sectionSubtitle}>Filtered Phrases for Restaurant</Text>

      {/* Phrases List */}
      <FlatList
        data={phrases}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.phraseCard}>
            <Text style={styles.phraseText}>{item.text}</Text>
            <View style={styles.actionRow}>
              <TouchableOpacity onPress={() => handleEditPhrase(item)} style={styles.editButton}>
                <Text style={styles.editText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleDeletePhrase(item.id)} style={styles.deleteButton}>
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        contentContainerStyle={styles.listContainer}
      />

      {/* Add New Phrase Floating Button */}
      <TouchableOpacity style={styles.fabButton} onPress={handleAddPhrase}>
        <Text style={styles.fabIcon}>+</Text>
        <Text style={styles.fabText}>Add New Phrase</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFEF91', padding: 16 },
  headerContainer: {
    backgroundColor: '#468432',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: { marginRight: 12 },
  backArrow: { fontSize: 22, color: '#FFFFFF', fontWeight: 'bold' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF' },
  sectionSubtitle: { fontSize: 16, fontWeight: '600', color: '#468432', marginBottom: 12 },
  listContainer: { paddingBottom: 80 },
  phraseCard: {
    backgroundColor: '#9AD872',
    borderRadius: 8,
    padding: 16,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: '#468432',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  phraseText: { fontSize: 16, color: '#333333', flex: 1, marginRight: 8 },
  actionRow: { flexDirection: 'row', gap: 6 },
  editButton: { paddingVertical: 6, paddingHorizontal: 8, backgroundColor: '#E3F2FD', borderRadius: 6 },
  editText: { color: '#1976D2', fontSize: 12, fontWeight: 'bold' },
  deleteButton: { paddingVertical: 6, paddingHorizontal: 8, backgroundColor: '#FFE5E5', borderRadius: 6 },
  deleteText: { color: '#D32F2F', fontSize: 12, fontWeight: 'bold' },
  fabButton: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    backgroundColor: '#FFA02E',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  fabIcon: { color: '#FFFFFF', fontSize: 20, fontWeight: 'bold', marginRight: 8 },
  fabText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});