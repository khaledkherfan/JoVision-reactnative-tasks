import { Component } from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
} from 'react-native';
import ComponentOneTask40 from '../Components/ComponentOneTask40';

class Task40 extends Component {

  constructor(props) {
    super(props);

    this.state = {
      isVisible: true,
    };
  }

  toggleComponent = () => {
    this.setState((previousState) => ({
      isVisible: !previousState.isVisible,
    }));
  };

  render() {
    const { isVisible } = this.state;

    return (
      <View style={styles.container}>

        <Text style={styles.title}>
          Task 40 - Redux
        </Text>

        <Button
          title={isVisible ? 'Hide Component' : 'Show Component'}
          onPress={this.toggleComponent}
        />

        {isVisible && <ComponentOneTask40 />}

      </View>
    );
  }
}

export default Task40;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 25,
    textAlign: 'center',
  },
});
