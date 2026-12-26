import { useState } from 'react';
import { View, Button, StyleSheet } from 'react-native';
import Task39ComponentOne from '../Components/ComponentOneTask39';

function Task39() {
  const [isVisible, setIsVisible] = useState(true);

  function toggleComponent() {
    setIsVisible(!isVisible);
  }

  return (
    <View style={styles.container}>
      <Button
        title={isVisible ? 'Hide Component' : 'Show Component'}
        onPress={toggleComponent}
      />

      {isVisible && <Task39ComponentOne />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
});

export default Task39;