// src/app/scenarios.tsx

import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../components/AppHeader';

interface Scenario {
  id: string;
  name: string;
  isCustom: boolean;
}

const INITIAL_SCENARIOS: Scenario[] = [
  { id: '1', name: 'Workplace', isCustom: false },
  { id: '2', name: 'Transportation', isCustom: false },
  { id: '3', name: 'Doctor', isCustom: false },
  { id: '4', name: 'Restaurant', isCustom: false },
];

const CATEGORY_CHIPS = ['All', 'Workplace', 'Transportation', 'Doctor', 'Restaurant'];

export default function ScenariosScreen() {
  const router = useRouter();
  const [scenarios, setScenarios] = useState<Scenario[]>(INITIAL_SCENARIOS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChip, setSelectedChip] = useState('All');

  // Browse & Filter Scenarios
  const filteredScenarios = scenarios.filter(scenario => {
    const matchesSearch = scenario.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesChip = selectedChip === 'All' || scenario.name.toLowerCase() === selectedChip.toLowerCase();
    return matchesSearch && matchesChip;
  });

  // Delete Custom Scenario
  const handleDeleteScenario = (id: string) => {
    setScenarios(scenarios.filter(s => s.id !== id));
  };

  // Edit Custom Scenario
  const handleEditScenario = (item: Scenario) => {
    if (!item.isCustom) {
      Alert.alert('Notice', 'Default scenarios cannot be edited.');
      return;
    }
    Alert.prompt 
      ? Alert.prompt('Edit Scenario', 'Update scenario name:', [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Save',
            onPress: (text) => {
              if (text && text.trim()) {
                setScenarios(scenarios.map(s => s.id === item.id ? { ...s, name: text } : s));
              }
            },
          },
        ], 'plain-text', item.name)
      : Alert.alert('Edit Scenario', `Editing ${item.name}`);
  };

  // Create Custom Scenario (FAB action)
  const handleAddScenarioPrompt = () => {
    Alert.prompt 
      ? Alert.prompt('Create Custom Scenario', 'Enter new scenario name:', [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Create',
            onPress: (text) => {
              if (text && text.trim()) {
                const newScenario: Scenario = {
                  id: Date.now().toString(),
                  name: text.trim(),
                  isCustom: true,
                };
                setScenarios([...scenarios, newScenario]);
              }
            },
          },
        ])
      : Alert.alert('Create Custom Scenario', 'Custom scenario creation triggered.');
  };

  // View Scenario Phrases (Navigate to Details)
  const handleViewPhrases = (scenarioName: string) => {
    // Pass the scenario name to the details route
    router.push({ pathname: '/scenario-details', params: { scenario: scenarioName } });
    const handleViewPhrases = (scenarioName: string) => {
    // Navigate to the scenario-details route
    router.push('/scenario-details');
  };
  };

  return (
    <View style={styles.container}>
      <SafeAreaView edges={['top']} style={styles.headerArea}>
        <AppHeader
          title="Situation Scenarios"
          onBack={() => (router.canGoBack() ? router.back() : router.replace('/'))}
        />
      </SafeAreaView>

      {/* Search Scenario Bar */}
      <TextInput
        style={styles.searchBar}
        placeholder="Search scenario..."
        placeholderTextColor="#666"
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      {/* Navigation Filter Chips */}
      <View style={styles.chipsContainer}>
        {CATEGORY_CHIPS.map(chip => (
          <TouchableOpacity
            key={chip}
            style={[styles.chip, selectedChip === chip && styles.activeChip]}
            onPress={() => setSelectedChip(chip)}
          >
            <Text style={[styles.chipText, selectedChip === chip && styles.activeChipText]}>
              {chip}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Scenario Cards List */}
      <FlatList
        data={filteredScenarios}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.scenarioCard}>
            <View style={styles.cardContent}>
              <Text style={styles.scenarioTitle}>{item.name}</Text>
              <TouchableOpacity 
                style={styles.viewButton}
                onPress={() => handleViewPhrases(item.name)}
              >
                <Text style={styles.viewButtonText}>View Phrases</Text>
              </TouchableOpacity>
            </View>

            {/* Custom Scenario Actions: Edit & Delete */}
            {item.isCustom && (
              <View style={styles.customActions}>
                <TouchableOpacity onPress={() => handleEditScenario(item)} style={styles.editButton}>
                  <Text style={styles.editText}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleDeleteScenario(item.id)} style={styles.deleteButton}>
                  <Text style={styles.deleteText}>Delete</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}
        contentContainerStyle={styles.listContainer}
      />

      {/* Floating Add Custom Scenario Button (#FFA02E) */}
      <TouchableOpacity style={styles.fabButton} onPress={handleAddScenarioPrompt}>
        <Text style={styles.fabIcon}>+</Text>
        <Text style={styles.fabText}>Add Scenario</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFEF91', padding: 16 },
  headerArea: {
    backgroundColor: '#468432',
    marginHorizontal: -16,
    marginTop: -16,
    marginBottom: 12,
  },
  searchBar: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#468432',
    marginBottom: 12,
    fontSize: 16,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#468432',
  },
  activeChip: { backgroundColor: '#468432' },
  chipText: { fontSize: 14, color: '#468432', fontWeight: '600' },
  activeChipText: { color: '#FFFFFF' },
  listContainer: { paddingBottom: 80 },
  scenarioCard: {
    backgroundColor: '#9AD872',
    borderRadius: 8,
    padding: 16,
    marginVertical: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#468432',
  },
  cardContent: { flex: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginRight: 10 },
  scenarioTitle: { fontSize: 16, fontWeight: 'bold', color: '#333333' },
  viewButton: { backgroundColor: '#FFFFFF', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 },
  viewButtonText: { color: '#468432', fontWeight: '600', fontSize: 12 },
  customActions: { flexDirection: 'row', gap: 6 },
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