import { useState } from 'react';
import { View, Button, StyleSheet } from 'react-native';
import MyClassPage from '../Components/MyClassPage_Task19';

function Task19() {
  const [show, setShow] = useState(false);

  return (
    <View style={styles.container}>
      <Button
        title="Show"
        onPress={() => setShow(true)}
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

export default Task19;