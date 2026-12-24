import { useState, useRef } from 'react';
import {View, TextInput, StyleSheet} from 'react-native';
import MyFunctionPage from '../Components/MyFunctionPage_Task24';

function Task24() {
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
      <MyFunctionPage ref={childRef} />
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

export default Task24;