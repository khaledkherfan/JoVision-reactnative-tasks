import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MyClassPage from '../Components/MyClassPage_Task23';

function Task23() {
  const [text, setText] = useState('');
  function handleTextChange(value) {
    setText(value);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        {text}
      </Text>

      <MyClassPage onTextChange={handleTextChange} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent:'center',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default Task23;