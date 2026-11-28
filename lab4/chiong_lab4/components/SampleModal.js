import React from 'react';
import { Modal, View, Image, ScrollView, Text, Button, StyleSheet } from 'react-native';

const LOREM =`
Chapter III: Attack by Stratagem

The supreme art of war is to subdue the enemy without fighting.

Thus, what is of supreme importance in war is to attack the enemy's strategy; next best is to disrupt his alliances; next best is to attack his army; and the worst policy is to attack cities.

For to win one hundred victories in one hundred battles is not the acme of skill. To subdue the enemy without fighting is the acme of skill.

— Sun Tzu, The Art of War
`;

const LONG_TEXT = Array(6).fill(LOREM).join('\n\n');

export default function SampleModal({ visible, onClose }) {
  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={styles.container}>
        <Image
          style={styles.image}
          source={require('../assets/suntzu.png')}
        />

        <ScrollView style={styles.scroll}>
          <Text style={styles.text}>{LONG_TEXT}</Text>
        </ScrollView>

        <View style={styles.buttonContainer}>
          <Button title="CLOSE" color="#E53935" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: 50,
    paddingHorizontal: 24,
    paddingBottom: 30,
    alignItems: 'center',
  },
  image: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
  scroll: {
    width: '100%',
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  text: {
    fontSize: 14,
    lineHeight: 21,
    color: '#333333',
    textAlign: 'justify',
  },
  buttonContainer: {
    width: 120,
  },
});