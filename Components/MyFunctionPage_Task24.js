import {
  forwardRef,
  useState,
  useImperativeHandle,
} from 'react';
import { View, Text, StyleSheet } from 'react-native';

const MyFunctionPage = forwardRef((props, ref) => {
  const [text, setText] = useState('');
  useImperativeHandle(ref, () => ({
    updateText(newText) {
      setText(newText);
    },
  }));

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        {text}
      </Text>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    padding: 20,
    width: '80%',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default MyFunctionPage;