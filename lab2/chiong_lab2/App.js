import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Profile</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Name:</Text>
        <Text style={styles.value}>Chrysler Morris P. Chiong</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Age:</Text>
        <Text style={styles.value}>21</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Course/Year/Section:</Text>
        <Text style={styles.value}>BS Computer Science, 3rd Year, Section 5</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>About Me:</Text>
        <Text style={styles.value}>
          Passionate about Chobani Greek yogurt. I enjoy
          GHOST whey protein cinnabon flavor.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Achievements:</Text>
        <Text style={styles.value}>- Zark's Jawbreaker Challenge winner</Text>
        <Text style={styles.value}>- Squat PR 352.74 lb</Text>
        <Text style={styles.value}>- Student Council Member (2022)</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Skills:</Text>
        <Text style={styles.value}>- Q – Ritual Nails</Text>
        <Text style={styles.value}>- W – Soul Ignition</Text>
        <Text style={styles.value}>- E – Ashen Pursuit</Text>
        <Text style={styles.value}>- R – Purgatory</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  section: {
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  value: {
    fontSize: 13,
    color: '#555555',
  },
});