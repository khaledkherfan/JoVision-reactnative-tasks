
import { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

function Task16() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Button
        title="Show"
        onPress={() => setIsVisible(!isVisible)}
      />

      <View style={styles.nameContainer}>
        {isVisible && <Text style={styles.name}>Khaled Kherfan</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nameContainer: {
    height: 50,
    justifyContent: 'center',
  },
  name: {
    fontSize: 24,
    marginTop: 20,
  },
});

export default Task16;
