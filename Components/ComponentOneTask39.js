import { View, Text, TextInput, StyleSheet } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { setText } from '../Redux/textSlice';

function ComponentOneTask39() {
  const text = useSelector((state) => state.text.value);
  const dispatch = useDispatch();

  function handleTextChange(newText) {
    dispatch(setText(newText));
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={text}
        onChangeText={handleTextChange}
      />

      <Text>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 20,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: 'gray',
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
  },
});

export default ComponentOneTask39;