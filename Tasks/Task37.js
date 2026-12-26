import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  StyleSheet,
} from 'react-native';

function generateRandomWord(length) {
  let result = '';
  const characters = 'abcdefghijklmnopqrstuvwxyz';

  for (let i = 0; i < length; i++) {
    result += characters.charAt(
      Math.floor(Math.random() * characters.length)
    );
  }

  return result;
}

function generateRandomText() {
  const wordsCount = Math.floor(Math.random() * 6) + 3;

  let words = [];

  for (let i = 0; i < wordsCount; i++) {
    const wordLength = Math.floor(Math.random() * 8) + 3;
    words.push(generateRandomWord(wordLength));
  }

  return words.join(' ') + '.';
}

function generateTexts() {
  return Array.from(
    { length: 100 },
    (_, index) => ({
      id: index.toString(),
      text: generateRandomText(),
    })
  );
}

function Task37() {
  const [texts, setTexts] = useState(generateTexts());
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);

    setTimeout(() => {
      setTexts(generateTexts());
      setRefreshing(false);
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        100 Random Texts
      </Text>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={true}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#2196F3']}
            progressBackgroundColor="#fff"
          />
        }
      >
        {texts.map((item) => (
          <Text
            key={item.id}
            style={styles.text}
          >
            - {item.text}
          </Text>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
    marginVertical: 15,
  },
  scrollView: {
    flex: 1,
  },
  text: {
    fontSize: 16,
    color: '#333',
    padding: 15,
    marginBottom: 8,
  },
});

export default Task37;