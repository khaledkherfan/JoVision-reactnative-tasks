import {
  View,
  StyleSheet,
} from 'react-native';
import Video from 'react-native-video';

function Task32() {
  return (
    <View style={styles.container}>
      <Video
        source={require('../Resources/Task32/video.mp4')}
        style={styles.video}
        poster={require('../Resources/Task32/poster.png')}
        posterResizeMode="contain"
        controls={true}
        resizeMode="contain"
        paused={true}
        onError={(error) => console.log('Video error:', error)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  video: {
    width: '100%',
    height: 250,
  },
});

export default Task32;