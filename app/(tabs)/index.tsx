import {
  Alert,
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Feather } from "@expo/vector-icons";

export default function ExplorerScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <Text style={styles.header}>Explorer</Text>

      {/* Categories */}
      <View style={styles.categories}>
        <Text style={styles.category}>Podcasts</Text>
        <Text style={styles.category}>Energize</Text>
        <Text style={styles.category}>Feel good</Text>
        <Text style={styles.category}>Workout</Text>
      </View>

      {/* Quick Picks */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Quick picks</Text>
        <Text style={styles.playAll}>Play All</Text>
      </View>

      {/* Song List */}
      {[
        {
          title: "Dance, Dance",
          artist: "Fall Out Boy",
          plays: "279M",
          image: require("../../assets/images/albums/from-under-the-cork-tree.jpg"),
        },
        {
          title: "Multo",
          artist: "Cup of Joe",
          plays: "296M",
          image: require("../../assets/images/albums/cup-and-joe.jpg"),
        },
        {
          title: "Lost",
          artist: "Linkin Park",
          plays: "196M",
          image: require("../../assets/images/albums/linkin-park-lost.jpg"),
        },
        {
          title: "Smooth Criminal",
          artist: "Alien Ant Farm",
          plays: "498M",
          image: require("../../assets/images/albums/alien-ant-farm.jpg"),
        },
      ].map((song, index) => (
        <View key={index} style={styles.songRow}>
          <Image source={song.image} style={styles.songImage} />
          <View>
            <Text style={styles.songTitle}>{song.title}</Text>
            <Text style={styles.songArtist}>{song.artist}</Text>
            <Text style={styles.songPlays}>{song.plays} plays</Text>
          </View>
        </View>
      ))}

      {/* Albums */}
      <Text style={styles.sectionTitle}>Albums for you</Text>

      <View style={styles.albumRow}>
        <View style={styles.albumCard}>
          <Image
            source={require("../../assets/images/albums/a-fever-you-cant-sweat-out.jpg")}
            style={styles.albumImage}
          />
          <Text style={styles.albumTitle}>A Fever You Can't Sweat Out</Text>
          <Text style={styles.albumArtist}>Panic! At The Disco</Text>
        </View>

        <View style={styles.albumCard}>
          <Image
            source={require("../../assets/images/albums/infinity-on-high.jpg")}
            style={styles.albumImage}
          />
          <Text style={styles.albumTitle}>Infinity On High</Text>
          <Text style={styles.albumArtist}>Fall Out Boy</Text>
        </View>
      </View>
      <View style={styles.bottomNav}>
        <View style={styles.navItem}>
          <Feather name="compass" size={22} color="#ffffff" />
          <Text style={styles.navLabel}>Explorer</Text>
        </View>

        <View style={styles.navItem}>
          <Feather name="heart" size={22} color="#ffffff" />
          <Text style={styles.navLabel}>My Collection</Text>
        </View>

        <View style={styles.navItem}>
          <Feather name="user" size={22} color="#ffffff" />
          <Text style={styles.navLabel}>Login</Text>
        </View>

        <View style={styles.navItem}>
          <Feather name="search" size={22} color="#ffffff" />
          <Text style={styles.navLabel}>Search</Text>
        </View>

        <View style={styles.navItem}>
          <Feather name="settings" size={22} color="#ffffff" />
          <Text style={styles.navLabel}>Settings</Text>
        </View>
      </View>

      {/* Required Alert Button */}
      <View style={styles.alertButton}>
        <Button
          title="ALERT"
          onPress={() => Alert.alert("Alert Button pressed")}
          color="#007AFF"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 14,
    paddingTop: 10,
    backgroundColor: "#000000",
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 16,
    textAlign: "center",
  },
  categories: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  category: {
    backgroundColor: "#1C1C1E",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 14,
    color: "#ffffff",
    fontSize: 12,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#ffffff",
  },
  playAll: {
    color: "#FF4FA3",
    fontWeight: "bold",
    fontSize: 14,
  },
  songRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  songImage: {
    width: 65,
    height: 65,
    borderRadius: 8,
    marginRight: 12,
  },
  songTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#ffffff",
  },
  songArtist: {
    color: "#b3b3b3",
    marginTop: 1,
    fontSize: 12,
  },
  songPlays: {
    color: "#7a7a7a",
    fontSize: 11,
    marginTop: 1,
  },
  albumRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
    marginBottom: 26,
  },
  albumCard: {
    width: "48%",
  },
  albumImage: {
    width: "100%",
    height: 130,
    borderRadius: 10,
    marginBottom: 6,
  },
  albumTitle: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 13,
  },
  albumArtist: {
    color: "#b3b3b3",
    fontSize: 12,
  },
  alertButton: {
    marginBottom: 30,
  },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: "#111111",
    borderTopWidth: 1,
    borderTopColor: "#222222",
  },

  navItem: {
    alignItems: "center",
    flex: 1,
  },

  navLabel: {
    color: "#ffffff",
    fontSize: 11,
    marginTop: 4,
  },
});
