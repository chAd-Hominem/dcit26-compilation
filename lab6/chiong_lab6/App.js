import 'react-native-gesture-handler';
import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { NavigationContainer, DrawerActions } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

// ---------- Product data (array) ----------

const PRODUCTS = [
  {
    key: '1',
    title: 'Chobani Greek Yogurt',
    rating: '5/5',
    description: 'Very yogurty.',
  },
  {
    key: '2',
    title: 'GHOST Whey Protein - Cinnabon',
    rating: '5/5',
    description: 'I love cinnabon.',
  },
  {
    key: '3',
    title: 'Monster Energy Drink - White',
    rating: '5/5',
    description: 'POWAAAAAAAAAAAAAAAAHHHHHHHHHHHHHH.',
  },
];

// ---------- Screens ----------

function HomeScreen({ navigation }) {
  return (
    <View style={styles.screen}>
      <FlatList
        data={PRODUCTS}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => navigation.navigate('Product', { product: item })}
          >
            <Text style={styles.itemText}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

function ProductScreen({ route }) {
  const { product } = route.params;

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.detail}>Rating: {product.rating}</Text>
      <Text style={styles.detail}>{product.description}</Text>
      <Text style={styles.detail}>Key: {product.key}</Text>
    </View>
  );
}

// ---------- Menu button that opens the drawer ----------

function MenuButton({ navigation }) {
  return (
    <TouchableOpacity
      style={styles.menuButton}
      onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
    >
      <Text style={styles.menuIcon}>☰</Text>
    </TouchableOpacity>
  );
}

// ---------- Stack ----------

function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={({ navigation }) => ({
          headerLeft: () => <MenuButton navigation={navigation} />,
        })}
      />
      <Stack.Screen name="Product" component={ProductScreen} />
    </Stack.Navigator>
  );
}

// ---------- Drawer (root) ----------

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator screenOptions={{ headerShown: false }}>
        <Drawer.Screen
          name="HomeDrawer"
          component={HomeStack}
          options={{ title: 'Home' }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F2F2F2',
    padding: 16,
  },
  item: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#888888',
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 10,
  },
  itemText: {
    fontSize: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  detail: {
    fontSize: 15,
    marginBottom: 4,
  },
  menuButton: {
    paddingHorizontal: 16,
  },
  menuIcon: {
    fontSize: 22,
  },
});