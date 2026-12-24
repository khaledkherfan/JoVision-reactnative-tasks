import React, { useState, useRef } from 'react';

import {
  View,
  TextInput,
  StyleSheet,
} from 'react-native';

import MyClassPage from '../Components/MyClassPage_Task25';

function Task25() {
  const [inputText, setInputText] = useState('');
  const childRef = useRef(null);

  function handleTextChange(value) {
    setInputText(value);

    childRef.current.updateText(value);
  }
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={inputText}
        onChangeText={handleTextChange}
      />
      <MyClassPage ref={childRef} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    width: '80%',
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 10,
    padding: 10,
  },
});

export default Task25;