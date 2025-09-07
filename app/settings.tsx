import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, Alert } from "react-native";
import {
  MaterialCommunityIcons,
  Feather,
  FontAwesome5,
  Ionicons,
} from "@expo/vector-icons";

// Sample user data (Replace with actual user data from props, state, or context)
const userName = "User Name"; // Replace with dynamic data
const userProfilePic = "https://th.bing.com/th/id/OIP.7O4_GREtLbxqPdJCTmfatQHaHa?rs=1&pid=ImgDetMain"; // Replace with actual URL

const SettingsScreen = () => {
  // Function to handle Themes button press
  const handleThemesPress = () => {
    Alert.alert("Themes", "Theme selection coming soon!");
    // You can navigate to another screen or open a modal here
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>User Settings</Text>
        <TouchableOpacity>
          <Feather name="more-vertical" size={22} color="black" />
        </TouchableOpacity>
      </View>

      {/* Profile Section */}
      <View style={styles.profileContainer}>
        <Image source={{ uri: userProfilePic }} style={styles.profileImage} />
        <View style={styles.userInfo}>
          <Text style={styles.username}>{userName}</Text>
          <Text style={styles.userTag}>#1451</Text>
        </View>
      </View>

      {/* Settings List */}
      <View style={styles.settingsList}>
        <TouchableOpacity style={styles.option} onPress={handleThemesPress}>
          <MaterialCommunityIcons name="palette" size={22} color="#000" />
          <Text style={styles.optionText}>Themes</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <Ionicons name="map" size={22} color="#000" />
          <Text style={styles.optionText}>Map Theme</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <FontAwesome5 name="exchange-alt" size={22} color="#000" />
          <Text style={styles.optionText}>Switch Account</Text>
        </TouchableOpacity>
      </View>

      {/* Logout Button at the Bottom */}
      <View style={styles.logoutContainer}>
        <TouchableOpacity style={styles.logout}>
          <Feather name="log-out" size={22} color="red" />
          <Text style={[styles.optionText, { color: "red" }]}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 20 },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
  },

  headerTitle: { fontSize: 22, fontWeight: "bold" },

  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    paddingVertical: 10,
  },

  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },

  userInfo: {
    flexDirection: "row",
    alignItems: "center",
  },

  username: { fontSize: 20, fontWeight: "bold", marginRight: 8 },

  userTag: { fontSize: 16, color: "#888" },

  settingsList: { flex: 1, marginTop: 15 }, // Ensures logout stays at bottom

  option: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },

  optionText: { fontSize: 18, fontWeight: "500", marginLeft: 10 },

  logoutContainer: {
    alignItems: "center",
    paddingBottom: 20,
  },

  logout: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
  },
});