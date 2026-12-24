import {useState} from 'react';
import {
  View,
  Text,
  Button,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';

function Task26() {
  const [ip, setIp] = useState('');
  const [loading, setLoading] = useState(false);

  const getIpNonBlocking = () => {
    fetch('https://api.ipify.org/')
      .then(response => {
        if (!response.ok) {
          throw new Error('Request failed');
        }
        return response.text();
      })
      .then(data => {
        setIp(data);
      })
      .catch(error => {
        Alert.alert('Error', error.message);
      });
  };

  const getIpBlocking = async () => {
    try {
      setLoading(true);

      const response = await fetch('https://api.ipify.org/');

      if (!response.ok) {
        throw new Error('Request failed');
      }
      const data = await response.text();
      setIp(data);
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your IP Address</Text>

      <Text style={styles.ip}>{ip}</Text>

      <View style={styles.button}>
        <Button
          title="Get IP (Non-blocking)"
          onPress={getIpNonBlocking}
        />
      </View>

      <View style={styles.button}>
        <Button
          title="Get IP (Blocking)"
          onPress={getIpBlocking}
        />
      </View>

      {loading && (
        <View style={styles.overlay}>
          <ActivityIndicator size="large" />
          <Text style={styles.loadingText}>Getting your IP...</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  ip: {
    fontSize: 18,
    marginBottom: 30,
  },
  button: {
    width: '80%',
    marginVertical: 10,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
  },
});

export default Task26;