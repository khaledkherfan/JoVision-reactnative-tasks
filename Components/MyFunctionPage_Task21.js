import { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

function MyFunctionPage() {
  useEffect(() => {
    console.log('MyFunctionPage loaded');
    return () => {
      console.log('MyFunctionPage unloaded');
    };
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        MyFunctionPage Component
      </Text>
    </View>
  );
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

export default MyFunctionPage;