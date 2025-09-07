import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.card} onPress={() => router.push('/contact')}>
        <Image source={require('C:/Users/91949/MySettingPage/myApp/assets/images/ehe.png')} style={styles.icon} />
        <Text style={styles.title}>Contact Us</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => router.push('/describe')}>
        <Image source={require('C:/Users/91949/MySettingPage/myApp/assets/images/heee.png')} style={styles.icon} />
        <Text style={styles.title}>Describe Issue</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => router.push('/help')}>
        <Image source={require('C:/Users/91949/MySettingPage/myApp/assets/images/help-icon-26.png')} style={styles.icon} />
        <Text style={styles.title}>Get Help</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => router.push('/done')}>
        <Image source={require('C:/Users/91949/MySettingPage/myApp/assets/images/frr.png')} style={styles.icon} />
        <Text style={styles.title}>Done! Issue Resolved</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E7F0FA',
    padding: 16,
    alignItems: 'center',
    justifyContent: 'flex-start', // Move content higher
    paddingTop: 50, // Adjust this value to move everything up
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    width: '90%',
    elevation: 4,
    flexDirection: 'row',
  },
  icon: {
    width: 40,
    height: 40,
    marginRight: 10,
    marginBottom: -5,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
});
