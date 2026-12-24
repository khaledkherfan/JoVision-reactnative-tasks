import { useState } from 'react';
import {
  View,
  Image,
  Button,
  Alert,
  StyleSheet,
} from 'react-native';

const images = [
  require('../Resources/Task27/1.png'),
  require('../Resources/Task27/2.png'),
  require('../Resources/Task27/3.png'),
];

function Task27() {
  const [selectedImage, setSelectedImage] = useState(0);

  const chooseImage = () => {
    Alert.alert(
      'Choose an Image',
      'Pick a number from 1, 2 and 3.',
      [
        {
          text: '1',
          onPress: () => setSelectedImage(0),
        },
        {
          text: '2',
          onPress: () => setSelectedImage(1),
        },
        {
          text: '3',
          onPress: () => setSelectedImage(2),
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Image
        source={images[selectedImage]}
        style={styles.image}
        resizeMode="contain"
      />

      <Button
        title="Choose Image"
        onPress={chooseImage}
      />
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
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  image: {
    width: 300,
    height: 300,
    marginBottom: 20,
  },
});

export default Task27;