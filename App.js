// App.js
import React, { useState } from 'react';
import { 
  SafeAreaView, 
  View, 
  Text, 
  TextInput, 
  FlatList, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView, 
  Switch, 
  Dimensions 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { height } = Dimensions.get('window');

export default function App() {
  const [screen, setScreen] = useState('welcome');
  const [darkMode, setDarkMode] = useState(false);
  const [activity, setActivity] = useState('');
  const [activities, setActivities] = useState([]);
  const [decision, setDecision] = useState('');

  const addActivity = () => {
    if (activity.trim() === '') return;
    setActivities([...activities, activity]);
    setActivity('');
  };

  const makeDecision = () => {
    if (activities.length === 0) {
      setDecision('No activities added yet!');
      return;
    }
    const randomIndex = Math.floor(Math.random() * activities.length);
    setDecision(activities[randomIndex]);
  };

  const clearList = () => {
    setActivities([]);
    setDecision('');
  };

  const toggleDarkMode = () => setDarkMode(!darkMode);

  // Background gradient
  const bgColors = darkMode 
    ? ['#141E30', '#243B55'] 
    : ['#e0eafc', '#cfdef3'];

  if (screen === 'welcome') {
    return (
      <LinearGradient colors={bgColors} style={styles.welcomeContainer}>
        <Text style={styles.welcomeTitle}>✨ Welcome in Cortexis ✨</Text>
        <Text style={styles.welcomeSubtitle}>Project Week</Text>

        {/* Glassy Start Button */}
        <TouchableOpacity style={styles.glassButton} onPress={() => setScreen('main')}>
          <Text style={styles.glassButtonText}>🚀 Start</Text>
        </TouchableOpacity>

        {/* Dark Mode Switch */}
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 30 }}>
          <Text style={{ color: '#fff', marginRight: 10 }}>🌙 Dark Mode</Text>
          <Switch value={darkMode} onValueChange={toggleDarkMode} />
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={bgColors} style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#0f2027', '#203a43', '#2c5364']}
        style={[styles.header, { height: height * 0.25 }]}
      >
        <Text style={styles.headerText}>🎉 Decision Maker 🎉</Text>
      </LinearGradient>

      {/* Body */}
      <View style={styles.body}>
        {/* Input Form */}
        <View style={styles.glassCard}>
          <TextInput
            placeholder="Enter an activity"
            placeholderTextColor="#111"
            value={activity}
            onChangeText={setActivity}
            style={styles.input}
          />
          <TouchableOpacity style={styles.glassButton} onPress={addActivity}>
            <Text style={styles.glassButtonText}>➕ Add Activity</Text>
          </TouchableOpacity>
        </View>

        {/* Activities List (center scrollable card) */}
        <View style={styles.activityBox}>
          <Text style={styles.listTitle}>Your Activities</Text>
          {activities.length === 0 ? (
            <Text style={styles.emptyText}>No activities yet 😴</Text>
          ) : (
            <ScrollView contentContainerStyle={{ alignItems: 'center' }}>
              {activities.map((item, index) => (
                <Text key={index} style={styles.listItem}>• {item}</Text>
              ))}
            </ScrollView>
          )}
        </View>

        {/* Decision Button 25% from bottom */}
        <View style={{ position: 'absolute', bottom: height * 0.25, width: '100%', alignItems: 'center' }}>
          <TouchableOpacity style={styles.gradientButton} onPress={makeDecision}>
            <Text style={styles.gradientButtonText}>🤔 What should I do?</Text>
          </TouchableOpacity>
        </View>

        {/* Decision Display */}
        {decision !== '' && (
          <Text style={styles.decisionText}>🎯 {decision}</Text>
        )}

        {/* Clear Button */}
        <TouchableOpacity style={[styles.glassButton, { backgroundColor: 'rgba(255,0,0,0.25)' }]} onPress={clearList}>
          <Text style={styles.glassButtonText}>🗑 Clear List</Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <LinearGradient
        colors={['#0f2027', '#203a43', '#2c5364']}
        style={styles.footer}
      >
        <Text style={styles.footerText}>
          © 2025 Cortexis Learning Hub | 
          <Text style={styles.footerLink}> nmuhammadmehroz@gmail.com </Text> | 
          <Text style={styles.footerLink}> My Portfolio </Text>
        </Text>
      </LinearGradient>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  // Welcome
  welcomeContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  welcomeTitle: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  welcomeSubtitle: {
    fontSize: 22,
    color: '#fff',
    marginBottom: 50,
  },

  // Main screen
  container: {
    flex: 1,
  },
  header: {
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  headerText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  body: {
    flex: 1,
    padding: 20,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },

  // Glassy form
  glassCard: {
    width: '100%',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  input: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    color: '#111',
  },

  // Glassy buttons
  glassButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    marginBottom: 10,
  },
  glassButtonText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#111',
  },

  // Gradient button
  gradientButton: {
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 30,
    backgroundColor: '#4caf50',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  gradientButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },

  // Activity list
  activityBox: {
    flex: 1,
    width: '100%',
    borderRadius: 15,
    padding: 15,
    marginVertical: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
  },
  listTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 10,
  },
  listItem: {
    fontSize: 16,
    color: '#111',
    marginBottom: 5,
  },
  emptyText: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#111',
  },

  decisionText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 20,
    textAlign: 'center',
    color: '#111',
  },

  footer: {
    paddingVertical: 15,
    alignItems: 'center',
  },
  footerText: {
    color: 'white',
    fontSize: 14,
    textAlign: 'center',
  },
  footerLink: {
    textDecorationLine: 'underline',
    color: '#a0e1e0',
  },
});
