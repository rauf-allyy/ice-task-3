import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet, TouchableOpacity, Keyboard } from 'react-native';

const movies = [
  'Meet the blacks',
  '50 shades of black',
  'American Pie',
  '8 mile',
  'Avengers: Endgame',
];

export default function App() {
  const [age, setAge] = useState('');
  const [screen, setScreen] = useState<'age' | 'movie'>('age');
  const [movieChoice, setMovieChoice] = useState('');
  const [selectedMovie, setSelectedMovie] = useState<string | null>(null);

  // Handle age submission
  const handleAgeSubmit = () => {
    const numAge = parseInt(age, 10);
    if (isNaN(numAge)) {
      Alert.alert('Invalid input', 'Please enter a valid number for age.');
      return;
    }
    if (numAge < 0) {
      Alert.alert('Invalid age', 'Age cannot be negative.');
      return;
    }
    if (numAge < 18) {
      Alert.alert('Underage', 'You must be at least 18 years old.');
      return;
    }
    if (numAge <= 21) {
      Alert.alert('Sorry', 'You must be over 21 to continue.');
      return;
    }
    setScreen('movie');
    setAge('');
    Keyboard.dismiss();
  };

  // Handle movie selection
  const handleMovieSubmit = () => {
    const choice = parseInt(movieChoice, 10);
    if (isNaN(choice) || choice < 1 || choice > 5) {
      Alert.alert('Invalid choice', 'Please enter a number between 1 and 5.');
      return;
    }
    setSelectedMovie(movies[choice - 1]);
    Keyboard.dismiss();
  };

  // Age screen
  if (screen === 'age') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Verify Your Age</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your age"
          keyboardType="numeric"
          value={age}
          onChangeText={setAge}
          maxLength={3}
        />
        <TouchableOpacity style={styles.button} onPress={handleAgeSubmit}>
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Movie selection screen
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose a Movie</Text>
      <Text style={styles.subtitle}>Pick a number (1-5):</Text>
      {movies.map((movie, idx) => (
        <Text key={movie}>{`${idx + 1}. ${movie}`}</Text>
      ))}
      <TextInput
        style={styles.input}
        placeholder="Enter number 1-5"
        keyboardType="numeric"
        value={movieChoice}
        onChangeText={setMovieChoice}
        maxLength={1}
      />
      <TouchableOpacity style={styles.button} onPress={handleMovieSubmit}>
        <Text style={styles.buttonText}>Select Movie</Text>
      </TouchableOpacity>
      {selectedMovie && (
        <Text style={styles.selectedMovie}>
          You selected: {selectedMovie}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  subtitle: { fontSize: 16, marginBottom: 10 },
  input: { borderWidth: 1, borderColor: '#aaa', borderRadius: 8, padding: 10, width: 200, marginBottom: 15, fontSize: 16 },
  button: { backgroundColor: '#fd07dcff', padding: 12, borderRadius: 8, width: 200, alignItems: 'center', marginBottom: 10 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  selectedMovie: { marginTop: 20, fontSize: 18, color: 'green' },
});
