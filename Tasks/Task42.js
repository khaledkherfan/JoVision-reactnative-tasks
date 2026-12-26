import {
  View,
  Text,
  Button,
  StyleSheet,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

function createNavigationHandler(navigation, screenName) {
  function handleNavigation() {
    navigation.navigate(screenName);
  }

  return handleNavigation;
}

function NavigationScreen({ screenNumber, navigation }) {
  const destinations = ['Screen 1', 'Screen 2', 'Screen 3', 'Screen 4'];

  const otherScreens = destinations.filter(
    (screen) => screen !== `Screen ${screenNumber}`
  );

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>
        Screen {screenNumber}
      </Text>

      <View style={styles.buttons}>
        {otherScreens.map((screen) => (
          <View style={styles.button} key={screen}>
            <Button
              title={`Go to ${screen}`}
              onPress={createNavigationHandler(navigation, screen)}
            />
          </View>
        ))}
      </View>
    </View>
  );
}

function ScreenOne({ navigation }) {
  return (
    <NavigationScreen
      screenNumber={1}
      navigation={navigation}
    />
  );
}

function ScreenTwo({ navigation }) {
  return (
    <NavigationScreen
      screenNumber={2}
      navigation={navigation}
    />
  );
}

function ScreenThree({ navigation }) {
  return (
    <NavigationScreen
      screenNumber={3}
      navigation={navigation}
    />
  );
}

function ScreenFour({ navigation }) {
  return (
    <NavigationScreen
      screenNumber={4}
      navigation={navigation}
    />
  );
}

function Task42() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#2563eb',
          tabBarInactiveTintColor: '#888',
          tabBarStyle: {
            height: 60,
            paddingBottom: 8,
            paddingTop: 8,
          },
        }}
      >
        <Tab.Screen
          name="Screen 1"
          component={ScreenOne}
        />

        <Tab.Screen
          name="Screen 2"
          component={ScreenTwo}
        />

        <Tab.Screen
          name="Screen 3"
          component={ScreenThree}
        />

        <Tab.Screen
          name="Screen 4"
          component={ScreenFour}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  subtitle: {
    fontSize: 16,
    marginBottom: 20,
  },

  buttons: {
    width: '80%',
  },

  button: {
    marginVertical: 8,
  },
});

export default Task42;