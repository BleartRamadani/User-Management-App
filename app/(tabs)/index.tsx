import { HelloWave } from "@/app-example/components/hello-wave";
import Header from "@/components/header";
import { LinearGradient } from "expo-linear-gradient";
import { Smartphone } from "lucide-react-native";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const Index = () => {
  return (
    <LinearGradient
      colors={["#dbeafe", "#e0e7ff", "#faf5ff"]}
      style={styles.main}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <Header Icon={() => <Smartphone stroke={"#f3f3f3"} width={28} />}>
        <View style={{ flexDirection: "row", gap: 10 }}>
          <Text
            style={{
              textAlign: "center",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            Hi there!
          </Text>
          <HelloWave />
        </View>
      </Header>
      <Text
        style={{
          textAlign: "center",
          width: 300,
          marginTop: 28,
          color: "#4b5563",
          fontSize: 18,
        }}
      >
        I&apos;m{" "}
        <Text style={{ fontWeight: "600", color: "#1f2937" }}>
          Bleart Ramadani
        </Text>
        , and this app was developed as part of my internship challenge for{" "}
        <Text style={{ fontWeight: "600", color: "#2563eb" }}>LinkPlus</Text>.
      </Text>
      <View style={styles.welcomeBox}>
        <Text style={{ color: "#374151", fontWeight: "500", fontSize: 16 }}>
          Welcome to the app!
        </Text>
      </View>
      <View style={{ flexDirection: "row", gap: 16 }}>
        <View
          style={{
            ...styles.circles,
            backgroundColor: "#60a5fa",
          }}
        />
        <View
          style={{
            ...styles.circles,
            backgroundColor: "#c084fc",
          }}
        />
        <View
          style={{
            ...styles.circles,
            backgroundColor: "#818cf8",
          }}
        />
      </View>
    </LinearGradient>
  );
};

export default Index;

const styles = StyleSheet.create({
  main: { flex: 1, justifyContent: "center", alignItems: "center" },
  welcomeBox: {
    width: 230,
    height: 49,
    boxShadow:
      "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    marginVertical: 32,
    borderRadius: 9999,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffffcc",
  },
  circles: {
    width: 8,
    height: 8,
    borderRadius: 100,
  },
});
