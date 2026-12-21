import { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import MyClassComponent_Task18 from '../Components/myClassComponent_Task18.js';

class Task18 extends Component {
  state = {
    isLoading: true,
  };

  componentDidMount() {
    setTimeout(() => {
      this.setState({ isLoading: false });
    }, 5000);
  }

  render() {
    return (
      <View style={styles.container}>
        {this.state.isLoading ? (
          <MyClassComponent_Task18 />
        ) : (
          <Text style={styles.name}>Khaled Kherfan</Text>
        )}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  name: {
    fontSize: 24,
  },
});

export default Task18;