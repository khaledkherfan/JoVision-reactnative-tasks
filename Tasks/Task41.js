import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';

const Tab = createBottomTabNavigator();

function ScreenOne() {
  return (
    <View style={styles.screen}>
      <Text style={styles.text}>Screen 1</Text>
    </View>
  );
}

function ScreenTwo() {
  return (
    <View style={styles.screen}>
      <Text style={styles.text}>Screen 2</Text>
    </View>
  );
}

function ScreenThree() {
  return (
    <View style={styles.screen}>
      <Text style={styles.text}>Screen 3</Text>
    </View>
  );
}

function ScreenFour() {
  return (
    <View style={styles.screen}>
      <Text style={styles.text}>Screen 4</Text>
    </View>
  );
}

function Task41() {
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
          tabBarLabelStyle: {
            fontSize: 12,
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
  },
  text: {
    fontSize: 28,
    fontWeight: 'bold',
  },
});

export default Task41;