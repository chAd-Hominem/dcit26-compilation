import React, { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet } from 'react-native';

const DOT_COLORS = ['#FF8A80', '#FFD180', '#A7FFEB', '#82B1FF', '#B388FF'];

export default function App() {
  const [enteredItem, setEnteredItem] = useState('');
  const [items, setItems] = useState([]);

  const addItemHandler = () => {
    if (enteredItem.trim() === '') return;
    setItems((current) => [
      ...current,
      { id: Date.now().toString(), text: enteredItem.trim() },
    ]);
    setEnteredItem('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Things</Text>
      <Text style={styles.subtitle}>
        {items.length} {items.length === 1 ? 'item' : 'items'}
      </Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter Item"
          placeholderTextColor="#BBBBBB"
          value={enteredItem}
          onChangeText={setEnteredItem}
          onSubmitEditing={addItemHandler}
        />
        <Button title="ADD" color="#222222" onPress={addItemHandler} />
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={styles.listItem}>
            <View
              style={[
                styles.dot,
                { backgroundColor: DOT_COLORS[index % DOT_COLORS.length] },
              ]}
            />
            <Text style={styles.itemText}>{item.text}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nothing here yet.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: 70,
    paddingHorizontal: 28,
  },
  title: {
    fontSize: 36,
    fontWeight: '300',
    color: '#222222',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 13,
    color: '#AAAAAA',
    marginTop: 4,
    marginBottom: 32,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  input: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#222222',
    paddingVertical: 8,
    marginRight: 16,
    fontSize: 16,
    color: '#222222',
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E5E5',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 16,
  },
  itemText: {
    fontSize: 16,
    color: '#333333',
  },
  emptyText: {
    color: '#CCCCCC',
    fontStyle: 'italic',
    marginTop: 12,
  },
});