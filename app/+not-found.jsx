import { Link } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const NotFound = () => {
  return (
    <View style={styles.center}>
      <Text style={styles.text}>Page not found</Text>
      <Link href="/" style={styles.button} asChild>
        <Pressable>
          <Text>Go Home</Text>
        </Pressable>
      </Link>
    </View>
  );
};

export default NotFound;

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "white",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "rgba(95, 95, 95, 0.7)",
    padding: 20,
    borderRadius: 20,
    width: "auto",
    color: "white",
  },
});
