import { Component } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';

class MyClassComponent_Task18 extends Component {
  render() {
    return (
      <View>
        <ActivityIndicator size="large" />
        <Text>Loading...</Text>
      </View>
    );
  }
}

export default MyClassComponent_Task18;