import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import useCurrentTime from '../Hooks/useCurrentTime';

function Task34() {
  const currentTime = useCurrentTime();
  const date = currentTime.toLocaleDateString();
  const time = currentTime.toLocaleTimeString();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Current Date</Text>
      <Text style={styles.value}>{date}</Text>
      <Text style={styles.title}>Current Time</Text>
      <Text style={styles.value}>{time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
  },
  value: {
    fontSize: 22,
    color: '#333',
    marginBottom: 30,
  },
});

export default Task34;