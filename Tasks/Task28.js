import {
  View,
  FlatList,
  Image,
  Pressable,
  Alert,
  StyleSheet,
} from 'react-native';

const images = [
  require('../Resources/Task28/1.png'),
  require('../Resources/Task28/2.png'),
  require('../Resources/Task28/3.png'),
  require('../Resources/Task28/4.png'),
  require('../Resources/Task28/5.png'),
  require('../Resources/Task28/6.png'),
  require('../Resources/Task28/7.png'),
  require('../Resources/Task28/8.png'),
  require('../Resources/Task28/9.png'),
  require('../Resources/Task28/10.png'),
];

function showSelectedImage(index) {
  Alert.alert(
    'Image Selected',
    `You have selected image : ${index + 1}`
  );
}

function renderImage({ item, index }) {
  return (
    <Pressable onPress={() => showSelectedImage(index)}>
      <Image
        source={item}
        style={styles.image}
        resizeMode="cover"
      />
    </Pressable>
  );
}

function Task28() {
  return (
    <View style={styles.container}>
      <FlatList
        data={images}
        renderItem={renderImage}
        keyExtractor={(item, index) => index.toString()}
        horizontal={true}
        showsHorizontalScrollIndicator={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  image: {
    width: 180,
    height: 180,
    marginHorizontal: 8,
    borderRadius: 10,
  },
});

export default Task28;