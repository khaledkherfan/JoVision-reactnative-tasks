import { useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
} from 'react-native';
import TextContext from '../Contexts/TextContext';
import ComponentOne from './ComponentOne';

function ComponentTwo() {
  const { sharedText, setSharedText } = useContext(TextContext);
  const handleTextChange = (text) => {
    setSharedText(text);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Component Two</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter some text"
        value={sharedText}
        onChangeText={handleTextChange}
      />
      <ComponentOne />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 6,
    padding: 10,
    color: '#000',
  },
});

export default ComponentTwo;