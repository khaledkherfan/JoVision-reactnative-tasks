import { useRef, useState } from 'react';
import {
  View,
  Pressable,
  Text,
  StyleSheet,
} from 'react-native';
import Video from 'react-native-video';

function Task33() {
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(true);

  const togglePlayback = () => {
    setPaused((currentPaused) => !currentPaused);
  };

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.videoContainer}
        onPress={togglePlayback}
      >
        <Video
          ref={videoRef}
          source={require('../Resources/Task32/video.mp4')}
          style={styles.video}
          poster={{
            source: require('../Resources/Task32/poster.png'),
            resizeMode: 'contain',
          }}
          controls={false}
          resizeMode="contain"
          paused={paused}
          onError={(error) => console.log('Video error:', error)}
        />

        <View style={styles.playButton}>
          <Text style={styles.playButtonText}>
            {paused ? '▶' : 'Ⅱ'}
          </Text>
        </View>
      </Pressable>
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
  videoContainer: {
    width: '100%',
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  playButton: {
    position: 'absolute',
    width: 65,
    height: 65,
    borderRadius: 35,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButtonText: {
    color: '#fff',
    fontSize: 30,
  },
});

export default Task33;
