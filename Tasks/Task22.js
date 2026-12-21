import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MyFunctionPage from '../Components/MyFunctionPage_Task22';

function Task22() {
  const [text, setText] = useState('');
  function handleTextChange(value) {
    setText(value);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        {text}
      </Text>

      <MyFunctionPage onTextChange={handleTextChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default Task22;
