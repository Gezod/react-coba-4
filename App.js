import React, { useRef, useState } from "react"; // TAMBAHKAN React di import
import {
  View,
  DrawerLayoutAndroid,
  StatusBar,
  ScrollView,
  Text,
  StyleSheet,
} from "react-native";

// Error Boundary untuk menangkap error
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  
  componentDidCatch(error, errorInfo) {
    console.log('Error caught:', error, errorInfo);
  }
  
  render() {
    if (this.state.hasError) {
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'red' }}>
          <Text style={{ color: 'white', fontSize: 16 }}>Error: {this.state.error?.toString()}</Text>
        </View>
      );
    }
    
    return this.props.children;
  }
}

// Komponen sederhana untuk testing
const SimpleButton = ({ text, onPress }) => (
  <View style={{padding: 10, backgroundColor: 'blue', margin: 5, borderRadius: 5}}>
    <Text style={{color: 'white'}} onPress={onPress}>{text}</Text>
  </View>
);

const App = () => {
  const drawer = useRef(null);

  const navigationView = () => (
    <ScrollView style={styles.drawer}>
      <Text style={styles.textMenus}>MENUS TEST:</Text>
      <SimpleButton text="Test Button 1" onPress={() => drawer.current?.closeDrawer()} />
      <SimpleButton text="Test Button 2" onPress={() => drawer.current?.closeDrawer()} />
      <SimpleButton text="Close Drawer" onPress={() => drawer.current?.closeDrawer()} />
    </ScrollView>
  );

  return (
    <ErrorBoundary>
      <DrawerLayoutAndroid
        ref={drawer}
        drawerWidth={300}
        drawerPosition="left"
        renderNavigationView={navigationView}
      >
        <StatusBar style="light" backgroundColor="#AA0002" />
        <View style={{ flex: 1, backgroundColor: 'green', justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: 'white', fontSize: 20, marginBottom: 20 }}>Main Content Area</Text>
          <SimpleButton text="Open Drawer" onPress={() => drawer.current?.openDrawer()} />
        </View>
      </DrawerLayoutAndroid>
    </ErrorBoundary>
  );
};

const styles = StyleSheet.create({
  drawer: { 
    padding: 20, 
    backgroundColor: "#333333", 
    flex: 1 
  },
  textMenus: {
    color: "white",
    fontSize: 18,
    marginBottom: 20,
    fontWeight: "bold",
  },
});

export default App;