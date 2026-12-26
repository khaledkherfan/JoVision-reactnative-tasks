import { Component } from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import TextContext from '../Contexts/TextContext';

class ComponentOne extends Component {
  static contextType = TextContext;

  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>
          {this.context.sharedText || 'No text entered yet'}
        </Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    borderRadius: 8,
    marginTop: 5,
  },
  text: {
    fontSize: 16,
    color: '#000',
  },
});

export default ComponentOne;