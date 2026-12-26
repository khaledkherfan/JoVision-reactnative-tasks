import { Component } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
} from 'react-native';
import { connect } from 'react-redux';
import { setText } from '../Redux/textSlice';

class ComponentOneTask40 extends Component {

  render() {
    const { text, setText } = this.props;

    return (
      <View style={styles.container}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
        />

        <Text style={styles.output}>
          {text}
        </Text>
      </View>
    );
  }
}

function mapStateToProps(state) {
  return {
    text: state.text.value,
  };
}

const mapDispatchToProps = {
  setText,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(ComponentOneTask40);

const styles = StyleSheet.create({
  container: {
    width: '85%',
    alignItems: 'center',
    marginVertical: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#888',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
  },

  output: {
    fontSize: 18,
    marginTop: 15,
  },
});