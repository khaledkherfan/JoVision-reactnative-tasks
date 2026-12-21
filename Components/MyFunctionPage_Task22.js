import { View, TextInput, StyleSheet } from 'react-native';

function MyFunctionPage({ onTextChange }) {

  function handleTextChange(event) {
    onTextChange(event.nativeEvent.text);
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        onEndEditing={handleTextChange}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    width: '80%',
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 10,
    padding: 10,
  },
});

export default MyFunctionPage;