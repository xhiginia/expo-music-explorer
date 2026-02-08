import {
  Alert,
  Button,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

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
        },
        {
          title: "Multo",
          artist: "Cup of Joe",
          plays: "296M",
        },
        {
          title: "Lost",
          artist: "Linkin Park",
          plays: "196M",
        },
        {
          title: "Smooth Criminal",
          artist: "Alien Ant Farm",
          plays: "498M",
        },
      ].map((song, index) => (
        <View key={index} style={styles.songRow}>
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
          <Text style={styles.albumTitle}>A Fever You Can't Sweat Out</Text>
          <Text style={styles.albumArtist}>Panic! At The Disco</Text>
        </View>

        <View style={styles.albumCard}>
          <Text style={styles.albumTitle}>Infinity On High</Text>
          <Text style={styles.albumArtist}>Fall Out Boy</Text>
        </View>
      </View>

      {/* Alert Button */}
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
    backgroundColor: "#000",
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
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
    color: "#fff",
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
    color: "#fff",
  },
  playAll: {
    color: "#FF4FA3",
    fontWeight: "bold",
    fontSize: 14,
  },
  songRow: {
    marginBottom: 12,
  },
  songTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#fff",
  },
  songArtist: {
    color: "#b3b3b3",
    fontSize: 12,
  },
  songPlays: {
    color: "#7a7a7a",
    fontSize: 11,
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
  albumTitle: {
    color: "#fff",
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
  songImage: {
    width: 65,
    height: 65,
    borderRadius: 8,
    marginRight: 12,
  },

  albumImage: {
    width: "100%",
    height: 130,
    borderRadius: 10,
    marginBottom: 6,
  },
});
