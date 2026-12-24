import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';

class MyClassPage extends Component {
  constructor(props) {
    super(props);

    this.state = {
      text: '',
    };
  }

  updateText = (newText) => {
    this.setState({
      text: newText,
    });
  };

  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>
          {this.state.text}
        </Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    padding: 20,
    borderRadius: 10,
    width: '80%',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default MyClassPage;