import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import TextContext from '../Contexts/TextContext';
import ComponentTwo from '../Components/ComponentTwo';

function Task38() {
  const [sharedText, setSharedText] = useState('');
  const contextValue = {
    sharedText,
    setSharedText,
  };

  return (
    <TextContext.Provider
        value={{ sharedText, setSharedText }}
        >
        <View style={styles.container}>
            <Text style={styles.title}>
            Shared Text Using Context
            </Text>

            <ScrollView>
            <ComponentTwo />
            <ComponentTwo />
            <ComponentTwo />
            <ComponentTwo />
            </ScrollView>
        </View>
      </TextContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
    marginVertical: 15,
  },
});

export default Task38;