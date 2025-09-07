import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';

// Define Themes
const themes = {
    light: { background: '#fff', text: '#000', accent: '#D4A373' },
    pastel: { background: '#F5E6E8', text: '#333', accent: '#A2678A' },
    blue: { background: '#006699', text: '#fff', accent: '#003366' },
    green: { background: '#00ffcc', text: '#fff', accent: '#00cc66' },
} as const;

 type ThemeKey = keyof typeof themes;

const SettingsScreen = () => {
  const [theme, setTheme] = useState<ThemeKey>('light');
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={[styles.container, { backgroundColor: themes[theme].background }]}> 
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: themes[theme].text }]}>Settings</Text>
      </View>

      {/* Theme Preview Box */}
      <Text style={[styles.sectionTitle, { color: themes[theme].text }]}>Selected Theme:</Text>
      <View style={[styles.themePreview, { backgroundColor: themes[theme].accent }]}>
        <Text style={[styles.previewText, { color: themes[theme].text }]}>
          {theme.charAt(0).toUpperCase() + theme.slice(1)}
        </Text>
      </View>

      {/* Theme Selection Button */}
      <TouchableOpacity 
        style={[styles.themeButton, { backgroundColor: themes[theme].accent }]} 
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.themeButtonText}>Change Theme</Text>
      </TouchableOpacity>

      {/* Theme Selection Modal */}
      <Modal animationType="slide" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Choose a Theme</Text>
            <View style={styles.themeGrid}>
              {Object.keys(themes).map((item) => (
                <TouchableOpacity
                  key={item}
                  style={[styles.themeOption, { backgroundColor: themes[item as ThemeKey].accent }]}
                  onPress={() => {
                    setTheme(item as ThemeKey);
                    setModalVisible(false);
                  }}
                >
                  <Text style={[styles.optionText, { color: themes[item as ThemeKey].text }]}>
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default SettingsScreen;

// Styles
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  headerTitle: { fontSize: 22, fontWeight: 'bold' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  
  themePreview: { width: '100%', padding: 20, borderRadius: 10, alignItems: 'center', marginBottom: 20 },
  previewText: { fontSize: 16, fontWeight: 'bold' },

  themeButton: { padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  themeButtonText: { color: '#fff', fontWeight: 'bold' },

  // Modal Styles
  modalContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalContent: { backgroundColor: '#fff', padding: 20, borderRadius: 10, width: 300, alignItems: 'center' },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  
  themeGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  themeOption: { padding: 10, borderRadius: 10, margin: 5, width: 100, alignItems: 'center' },
  optionText: { fontWeight: 'bold' },

  closeButton: { marginTop: 20, padding: 10, backgroundColor: '#555', borderRadius: 5 },
  closeButtonText: { color: '#fff', fontWeight: 'bold' },
});