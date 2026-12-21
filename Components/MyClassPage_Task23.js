import { Component } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

class MyClassPage extends Component {
  handleTextChange = (event) => {
    this.props.onTextChange(event.nativeEvent.text);
  };

  render() {
    return (
      <View style={styles.container}>
        <TextInput
          style={styles.input}
          onEndEditing={this.handleTextChange}
        />
      </View>
    );
  }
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

export default MyClassPage;
