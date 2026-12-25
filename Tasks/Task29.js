import { useRef, useState } from 'react';
import {
  View,
  FlatList,
  Image,
  Pressable,
  Alert,
  Button,
  Modal,
  Text,
  TextInput,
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

function Task29() {
  const flatListRef = useRef(null);

  const [modalVisible, setModalVisible] = useState(false);
  const [imageIndex, setImageIndex] = useState('');

  const showSelectedImage = (index) => {
    Alert.alert(
      'Image Selected',
      `You have selected image : ${index}`
    );
  };

  const renderImage = ({ item, index }) => {
    return (
      <Pressable onPress={() => showSelectedImage(index)}>
        <Image
          source={item}
          style={styles.image}
          resizeMode="contain"
        />
      </Pressable>
    );
  };

  const scrollToImage = () => {
    const index = Number(imageIndex);

    if (
      imageIndex.trim() === '' ||
      !Number.isInteger(index) ||
      index < 0 ||
      index >= images.length
    ) {
      Alert.alert(
        'Invalid Index',
        `Enter an index between 0 and ${images.length - 1}.`
      );
      return;
    }

    setModalVisible(false);
    setImageIndex('');

    flatListRef.current?.scrollToIndex({
      index: index,
      animated: true,
      viewPosition: 0.5,
    });
  };

  const handleScrollToIndexFailed = (info) => {
    flatListRef.current?.scrollToOffset({
      offset: info.averageItemLength * info.index,
      animated: true,
    });

    setTimeout(() => {
      flatListRef.current?.scrollToIndex({
        index: info.index,
        animated: true,
        viewPosition: 0.5,
      });
    }, 300);
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={images}
        renderItem={renderImage}
        keyExtractor={(item, index) => index.toString()}
        horizontal
        showsHorizontalScrollIndicator
        onScrollToIndexFailed={handleScrollToIndexFailed}
        getItemLayout={(data, index) => ({
          length: 196,
          offset: 196 * index,
          index,
        })}
      />

        <View style={styles.buttonContainer}>
            <Button
                title="Go to Image"
                onPress={() => setModalVisible(true)}
            />
        </View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>

            <Text style={styles.title}>
              Enter Image Index
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter index (0 - 9)"
              keyboardType="numeric"
              value={imageIndex}
              onChangeText={setImageIndex}
            />

            <Button
              title="Submit"
              onPress={scrollToImage}
            />

            <Button
              title="Cancel"
              onPress={() => setModalVisible(false)}
            />

          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#fff',
    padding: 10,
  },
  buttonContainer: {
     flex: 50,
     justifyContent: 'center',
     alignItems: 'center',
    },
  image: {
    width: 180,
    height: 180,
    marginHorizontal: 8,
  },
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    width: '85%',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    gap: 15,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 5,
    padding: 10,
    color: '#000',
  },
});

export default Task29;