// src/app/phrases.tsx

import { useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface Phrase {
  id: string;
  text: string;
}

const INITIAL_PHRASES: Phrase[] = [
  { id: '1', text: 'Thank you' },
  { id: '2', text: 'I am deaf' },
  { id: '3', text: 'Please write it down' },
  { id: '4', text: 'Can you please repeat that?' },
  { id: '5', text: 'Where is the nearest exit?' },
];

export default function PhrasesScreen() {
  const router = useRouter();
  const [phrases, setPhrases] = useState<Phrase[]>(INITIAL_PHRASES);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPhrase, setSelectedPhrase] = useState<string | null>(null);
  const [editorMode, setEditorMode] = useState<'add' | 'edit' | null>(null);
  const [editingPhraseId, setEditingPhraseId] = useState<string | null>(null);
  const [phraseDraft, setPhraseDraft] = useState('');
  const [editorError, setEditorError] = useState('');

  // Filter phrases based on search
  const filteredPhrases = phrases.filter(phrase =>
    phrase.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddPhrase = () => {
    setPhraseDraft('');
    setEditingPhraseId(null);
    setEditorError('');
    setEditorMode('add');
  };

  const handleEditPhrase = (item: Phrase) => {
    setPhraseDraft(item.text);
    setEditingPhraseId(item.id);
    setEditorError('');
    setEditorMode('edit');
  };

  const handleSavePhrase = () => {
    const text = phraseDraft.trim();
    if (!text) {
      setEditorError('Enter a phrase before saving.');
      return;
    }

    if (editorMode === 'edit' && editingPhraseId) {
      setPhrases((current) =>
        current.map((phrase) =>
          phrase.id === editingPhraseId ? { ...phrase, text } : phrase
        )
      );
    } else {
      setPhrases((current) => [...current, { id: Date.now().toString(), text }]);
    }
    setEditorMode(null);
  };

  const handleDeletePhrase = (id: string) => {
    setPhrases((current) => current.filter((phrase) => phrase.id !== id));
  };

  const handleUsePhrase = (text: string) => {
    setSelectedPhrase(text);
  };

  return (
    <View style={styles.container}>
      {/* Top Header Container with Back Arrow (#468432) */}
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Phrase Library</Text>
      </View>

      {/* Search Phrase Bar */}
      <TextInput
        style={styles.searchBar}
        placeholder="Search phrase..."
        placeholderTextColor="#666"
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      {/* Browse phrases */}
      <FlatList
        data={filteredPhrases}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.phraseCard}>
            <View style={styles.phraseContent}>
              <Text style={styles.phraseText}>{item.text}</Text>
            </View>

            <View style={styles.actionRow}>
              <TouchableOpacity
                onPress={() => handleUsePhrase(item.text)}
                style={styles.useButton}
                accessibilityRole="button"
                accessibilityLabel={`Use phrase: ${item.text}`}
              >
                <Text style={styles.useText}>Use</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleEditPhrase(item)} style={styles.editButton}>
                <Text style={styles.editText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleDeletePhrase(item.id)}
                style={styles.deleteButton}
                accessibilityRole="button"
                accessibilityLabel={`Delete phrase: ${item.text}`}
              >
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        contentContainerStyle={styles.listContainer}
      />

      {/* Floating Add Phrase Button (#FFA02E) */}
      <TouchableOpacity style={styles.fabButton} onPress={handleAddPhrase}>
        <Text style={styles.fabIcon}>+</Text>
        <Text style={styles.fabText}>Add Phrase</Text>
      </TouchableOpacity>

      <Modal
        visible={editorMode !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setEditorMode(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.editorContent}>
            <Text style={styles.editorTitle}>
              {editorMode === 'edit' ? 'Edit Phrase' : 'Add Phrase'}
            </Text>
            <TextInput
              style={styles.editorInput}
              placeholder="Enter a communication phrase"
              placeholderTextColor="#666"
              value={phraseDraft}
              onChangeText={(text) => {
                setPhraseDraft(text);
                setEditorError('');
              }}
              autoFocus
              accessibilityLabel="Phrase text"
            />
            {editorError ? <Text style={styles.editorError}>{editorError}</Text> : null}
            <View style={styles.editorActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setEditorMode(null)}
                accessibilityRole="button"
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.saveButton}
                onPress={handleSavePhrase}
                accessibilityRole="button"
              >
                <Text style={styles.saveButtonText}>
                  {editorMode === 'edit' ? 'Save' : 'Add'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Modal for Display Large Text */}
      <Modal
        visible={selectedPhrase !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedPhrase(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.largeDisplayText}>{selectedPhrase}</Text>
            <TouchableOpacity style={styles.closeButton} onPress={() => setSelectedPhrase(null)}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#FFEF91', 
    padding: 16 
  },
  headerContainer: {
    backgroundColor: '#468432',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: { 
    marginRight: 12 
  },
  backArrow: { 
    fontSize: 22, 
    color: '#FFFFFF', 
    fontWeight: 'bold' 
  },
  headerTitle: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    color: '#FFFFFF' 
  },
  searchBar: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#468432',
    marginBottom: 16,
    fontSize: 16,
  },
  listContainer: { 
    paddingBottom: 80 
  },
  phraseCard: {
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
  phraseContent: { 
    flex: 1, 
    marginRight: 10 
  },
  phraseText: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: '#333333' 
  },
  actionRow: { 
    flexDirection: 'row', 
    gap: 6,
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
  },
  useButton: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
  },
  useText: {
    color: '#468432',
    fontSize: 12,
    fontWeight: 'bold',
  },
  editButton: { 
    paddingVertical: 6, 
    paddingHorizontal: 8, 
    backgroundColor: '#E3F2FD', 
    borderRadius: 6 
  },
  editText: { 
    color: '#1976D2', 
    fontSize: 12, 
    fontWeight: 'bold' 
  },
  deleteButton: { 
    paddingVertical: 6, 
    paddingHorizontal: 8, 
    backgroundColor: '#FFE5E5', 
    borderRadius: 6 
  },
  deleteText: { 
    color: '#D32F2F', 
    fontSize: 12, 
    fontWeight: 'bold' 
  },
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
  fabIcon: { 
    color: '#FFFFFF', 
    fontSize: 20, 
    fontWeight: 'bold', 
    marginRight: 8 
  },
  fabText: { 
    color: '#FFFFFF', 
    fontSize: 16, 
    fontWeight: 'bold' 
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#FFEF91',
    padding: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#468432',
    width: '100%',
    alignItems: 'center',
  },
  editorContent: {
    width: '100%',
    maxWidth: 420,
    padding: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#468432',
  },
  editorTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#468432',
    marginBottom: 16,
  },
  editorInput: {
    minHeight: 48,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#468432',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    color: '#333333',
    fontSize: 16,
  },
  editorError: {
    marginTop: 8,
    color: '#D32F2F',
    fontSize: 14,
  },
  editorActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    marginTop: 20,
  },
  cancelButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#E3F2FD',
  },
  cancelButtonText: {
    color: '#1976D2',
    fontWeight: '600',
  },
  saveButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#468432',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  largeDisplayText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#468432',
    textAlign: 'center',
    marginBottom: 24,
  },
    closeButton: {
    backgroundColor: '#468432',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  closeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});