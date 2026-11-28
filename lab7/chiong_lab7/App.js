import 'react-native-gesture-handler';
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { NavigationContainer, DrawerActions } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { FontAwesome } from '@expo/vector-icons';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

const COLORS = {
  primary: '#4F46E5',
  primaryLight: '#EEF2FF',
  background: '#F5F6FA',
  card: '#FFFFFF',
  text: '#1F2937',
  muted: '#6B7280',
  border: '#E5E7EB',
};

const formatDate = (isoString) =>
  new Date(isoString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

// ---------- Home screen ----------

function HomeScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUser = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://randomuser.me/api/');
      const json = await response.json();
      setUser(json.results[0]);
    } catch (e) {
      setError('Could not load a user. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <View style={styles.homeScreen}>
      <View style={styles.homeCard}>
        {loading ? (
          <ActivityIndicator size="large" color={COLORS.primary} style={styles.loader} />
        ) : error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : (
          <>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => navigation.navigate('Profile', { user })}
            >
              <View style={styles.avatarRing}>
                <Image source={{ uri: user.picture.large }} style={styles.homeImage} />
              </View>
            </TouchableOpacity>

            <Text style={styles.homeName}>
              {user.name.first} {user.name.last}
            </Text>

            <View style={styles.locationRow}>
              <FontAwesome name="map-marker" size={13} color={COLORS.muted} />
              <Text style={styles.locationText}>
                {user.location.city}, {user.location.country}
              </Text>
            </View>

            <Text style={styles.hint}>Tap the photo to view profile</Text>
          </>
        )}
      </View>

      <TouchableOpacity
        style={[styles.primaryButton, loading && styles.buttonDisabled]}
        onPress={fetchUser}
        disabled={loading}
        activeOpacity={0.8}
      >
        <FontAwesome name="random" size={15} color="#FFFFFF" />
        <Text style={styles.primaryButtonText}>RANDOM USER</Text>
      </TouchableOpacity>
    </View>
  );
}

// ---------- Profile screen ----------

function Stat({ label, value }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function Section({ icon, title, children }) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionIcon}>
          <FontAwesome name={icon} size={13} color={COLORS.primary} />
        </View>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

function Row({ icon, label, value, last }) {
  return (
    <View style={[styles.row, last && styles.rowLast]}>
      <FontAwesome name={icon} size={14} color={COLORS.muted} style={styles.rowIcon} />
      <View style={styles.rowContent}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Text style={styles.rowValue}>{value}</Text>
      </View>
    </View>
  );
}

function ProfileScreen({ route }) {
  const { user } = route.params;
  const { street, city, state, country } = user.location;

  return (
    <ScrollView style={styles.profileScreen} contentContainerStyle={styles.profileContent}>
      <View style={styles.banner} />

      <View style={styles.profileHeader}>
        <View style={styles.profileAvatarRing}>
          <Image source={{ uri: user.picture.large }} style={styles.profileImage} />
        </View>
        <Text style={styles.profileName}>
          {user.name.title} {user.name.first} {user.name.last}
        </Text>
        <Text style={styles.username}>@{user.login.username}</Text>

        <View style={styles.statsRow}>
          <Stat label="Age" value={user.dob.age} />
          <View style={styles.statDivider} />
          <Stat label="Gender" value={capitalize(user.gender)} />
          <View style={styles.statDivider} />
          <Stat label="Country" value={user.nat} />
        </View>
      </View>

      <Section icon="user" title="About">
        <Row icon="birthday-cake" label="Birthday" value={formatDate(user.dob.date)} />
        <Row
          icon="home"
          label="Address"
          value={`${street.number} ${street.name}, ${city}, ${state}, ${country}`}
          last
        />
      </Section>

      <Section icon="envelope" title="Contact">
        <Row icon="at" label="Email" value={user.email} />
        <Row icon="phone" label="Phone" value={user.phone} />
        <Row icon="mobile" label="Cell" value={user.cell} last />
      </Section>

      <Section icon="ellipsis-h" title="Other">
        <Row icon="calendar" label="Date registered" value={formatDate(user.registered.date)} />
        <Row
          icon="clock-o"
          label="Member for"
          value={`${user.registered.age} years`}
          last
        />
      </Section>
    </ScrollView>
  );
}

// ---------- Menu button that opens the drawer ----------

function MenuButton({ navigation }) {
  return (
    <TouchableOpacity
      style={styles.menuButton}
      onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
    >
      <FontAwesome name="bars" size={20} color="#FFFFFF" />
    </TouchableOpacity>
  );
}

// ---------- Stack ----------

const headerStyles = {
  headerStyle: { backgroundColor: COLORS.primary, elevation: 0, shadowOpacity: 0 },
  headerTintColor: '#FFFFFF',
  headerTitleStyle: { fontWeight: 'bold' },
};

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={headerStyles}>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={({ navigation }) => ({
          headerLeft: () => <MenuButton navigation={navigation} />,
        })}
      />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  );
}

// ---------- Drawer (root) ----------

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        screenOptions={{
          headerShown: false,
          drawerActiveTintColor: COLORS.primary,
          drawerActiveBackgroundColor: COLORS.primaryLight,
          drawerLabelStyle: { fontWeight: 'bold' },
        }}
      >
        <Drawer.Screen
          name="HomeDrawer"
          component={HomeStack}
          options={{
            title: 'Home',
            drawerIcon: ({ color, size }) => (
              <FontAwesome name="home" size={size} color={color} />
            ),
          }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

const shadow = {
  shadowColor: '#000000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.08,
  shadowRadius: 10,
  elevation: 3,
};

const styles = StyleSheet.create({
  // Home
  homeScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
    padding: 24,
  },
  homeCard: {
    width: '100%',
    maxWidth: 360,
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 20,
    paddingVertical: 32,
    paddingHorizontal: 20,
    minHeight: 300,
    justifyContent: 'center',
    ...shadow,
  },
  loader: {
    marginVertical: 40,
  },
  avatarRing: {
    padding: 4,
    borderRadius: 84,
    borderWidth: 3,
    borderColor: COLORS.primary,
  },
  homeImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
  },
  homeName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 16,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  locationText: {
    fontSize: 14,
    color: COLORS.muted,
    marginLeft: 6,
  },
  hint: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 14,
    fontStyle: 'italic',
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 30,
    marginTop: 24,
    ...shadow,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
    letterSpacing: 1,
    marginLeft: 10,
  },
  errorText: {
    color: '#E53935',
    textAlign: 'center',
  },

  // Profile
  profileScreen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  profileContent: {
    paddingBottom: 24,
  },
  banner: {
    height: 110,
    backgroundColor: COLORS.primary,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  profileHeader: {
    alignItems: 'center',
    backgroundColor: COLORS.card,
    marginHorizontal: 16,
    marginTop: -60,
    borderRadius: 20,
    paddingBottom: 18,
    marginBottom: 16,
    ...shadow,
  },
  profileAvatarRing: {
    marginTop: -50,
    padding: 4,
    backgroundColor: COLORS.card,
    borderRadius: 64,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 10,
  },
  username: {
    fontSize: 13,
    color: COLORS.primary,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    paddingHorizontal: 10,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: COLORS.border,
  },
  section: {
    backgroundColor: COLORS.card,
    marginHorizontal: 16,
    marginBottom: 14,
    borderRadius: 16,
    padding: 16,
    ...shadow,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginLeft: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  rowLast: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  rowIcon: {
    width: 22,
    marginTop: 2,
  },
  rowContent: {
    flex: 1,
    marginLeft: 6,
  },
  rowLabel: {
    fontSize: 12,
    color: COLORS.muted,
  },
  rowValue: {
    fontSize: 14,
    color: COLORS.text,
    marginTop: 2,
  },

  // Header
  menuButton: {
    paddingHorizontal: 16,
  },
});