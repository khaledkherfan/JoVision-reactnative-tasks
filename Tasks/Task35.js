import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'userInfo';
function Task35() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [country, setCountry] = useState('');

  useEffect(() => {
    loadUserInfo();
  }, []);

  const loadUserInfo = async () => {
    try {
      const savedData = await AsyncStorage.getItem(STORAGE_KEY);

      if (savedData !== null) {
        const userInfo = JSON.parse(savedData);

        const currentTime = Date.now();
        const savedTime = new Date(userInfo.timestamp).getTime();

        const oneMinute = 60 * 1000;

        if (
          Number.isFinite(savedTime) &&
          currentTime >= savedTime &&
          currentTime - savedTime < oneMinute
        ) {
          setName(userInfo.name);
          setAge(userInfo.age);
          setCountry(userInfo.country);
        } else {
          await AsyncStorage.removeItem(STORAGE_KEY);
        }
      }
    } catch (error) {
      console.log('Error loading user information:', error);
    }
  };

  const validateInputs = () => {
    const trimmedName = name.trim();
    const trimmedAge = age.trim();
    const trimmedCountry = country.trim();

    if (!trimmedName || !trimmedAge || !trimmedCountry) {
      Alert.alert('Validation Error', 'All fields are required.');
      return false;
    }

    if (!/^[a-zA-Z ]+$/.test(trimmedName)) {
      Alert.alert(
        'Invalid Name',
        'Name must contain letters and spaces only.'
      );
      return false;
    }

    if (!/^\d+$/.test(trimmedAge)) {
      Alert.alert(
        'Invalid Age',
        'Age must be a whole number.'
      );
      return false;
    }

    const numericAge = Number(trimmedAge);

    if (numericAge < 1 || numericAge > 120) {
      Alert.alert(
        'Invalid Age',
        'Age must be between 1 and 120.'
      );
      return false;
    }

    if (!/^[a-zA-Z ]+$/.test(trimmedCountry)) {
      Alert.alert(
        'Invalid Country',
        'Country must contain letters and spaces only.'
      );
      return false;
    }

    return true;
  };

  const submitUserInfo = async () => {
    if (!validateInputs()) {
      return;
    }

    const userInfo = {
      name: name.trim(),
      age: age.trim(),
      country: country.trim(),
      timestamp: new Date().toISOString(),
    };

    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(userInfo)
      );

      Alert.alert(
        'Success',
        'Your information has been saved!'
      );
    } catch (error) {
      console.log('Error saving user information:', error);

      Alert.alert(
        'Error',
        'Could not save your information.'
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>User Information</Text>

      <Text style={styles.label}>Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Age</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your age"
        value={age}
        onChangeText={setAge}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Country</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your country"
        value={country}
        onChangeText={setCountry}
      />

      <Button
        title="Submit"
        onPress={submitUserInfo}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#000',
    marginBottom: 30,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    color: '#000',
  },
});

export default Task35;