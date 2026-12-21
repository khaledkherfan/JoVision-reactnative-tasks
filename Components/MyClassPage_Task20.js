import { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';

class MyClassPage extends Component {

  componentDidMount() {
    console.log('MyClassPage loaded');
  }
  componentWillUnmount() {
    console.log('MyClassPage unloaded');
  }
  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>MyClassPage component.</Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    padding: 20,
  },
  text: {
    fontSize: 20,
  },
});

export default MyClassPage;