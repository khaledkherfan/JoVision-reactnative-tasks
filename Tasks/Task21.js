import { useState } from 'react';
import { View, Button, StyleSheet } from 'react-native';
import MyFunctionPage from '../Components/MyFunctionPage_Task21';

function Task21() {
  const [show, setShow] = useState(false);

  function togglePage() {
    setShow(!show);
  }
  return (
    <View style={styles.container}>
        <Button
          title={show ? 'Hide' : 'Show'}
          onPress={togglePage}
        />
      {show && <MyFunctionPage />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Task21;
