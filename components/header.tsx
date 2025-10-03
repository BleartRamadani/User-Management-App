import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, View } from "react-native";

const Header = ({ children, Icon }: any) => {
  return (
    <View
      style={{
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <LinearGradient
        colors={["#3b82f6", "#9333ea"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.logoBox}
      >
        <Icon />
      </LinearGradient>
      <View style={styles.titleBox}>
        {children}
        <LinearGradient
          colors={["#3b82f6", "#9333ea"]}
          style={{ width: 64, height: 4, marginTop: 8 }}
        />
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  logoBox: {
    width: 96,
    height: 96,
    borderRadius: 24,
    boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
    justifyContent: "center",
    alignItems: "center",
  },
  titleBox: {
    width: 300,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 16,
  },
});
