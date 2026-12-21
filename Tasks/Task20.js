import { useState } from 'react';
import { View, Button, StyleSheet } from 'react-native';
import MyClassPage from '../Components/MyClassPage_Task20';

function Task20() {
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

      {show && <MyClassPage />}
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

export default Task20;