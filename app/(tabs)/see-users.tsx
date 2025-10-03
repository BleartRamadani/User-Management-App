import Header from "@/components/header";
import { LinearGradient } from "expo-linear-gradient";
import { Link, useRouter } from "expo-router";
import { Building, Mail, Pen, User, Users2 } from "lucide-react-native";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSelector } from "react-redux";

const SeeUser = () => {
  const router = useRouter();
  const users = useSelector((state: any) => state.users.list);
  const [isFocused, setIsFocused] = useState(false);
  const [searchBar, setSearchBar] = useState("");

  const filteredUsers = users.filter(
    (user: any) =>
      user.name.toLowerCase().includes(searchBar.toLowerCase()) ||
      user.email.toLowerCase().includes(searchBar.toLowerCase())
  );

  return (
    <LinearGradient
      colors={["#dbeafe", "#e0e7ff", "#faf5ff"]}
      style={{ flex: 1 }}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.main}>
          <Header Icon={() => <Users2 stroke={"#f3f3f3"} width={28} />}>
            <Text
              style={{
                textAlign: "center",
                fontSize: 30,
                fontWeight: 700,
              }}
            >
              Our Users
            </Text>
          </Header>

          <TextInput
            style={{
              ...styles.searchInput,
              borderColor: isFocused ? "transparent" : "#e5e7eb",
              boxShadow: isFocused ? "0 0 0 2px #3b82f6" : "0 0 0 0 #ffffff00",
            }}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={"Search users..."}
            placeholderTextColor="gray"
            value={searchBar}
            onChangeText={(text) => setSearchBar(text)}
          />

          <View style={styles.usersBox}>
            {filteredUsers.map((item: any) => {
              return (
                // @ts-ignore
                <Link href={`/user/${item.id}`} asChild key={item.id}>
                  <TouchableOpacity style={styles.userBox} activeOpacity={0.8}>
                    <TouchableOpacity
                      // @ts-ignore
                      onPress={() => router.push(`/update/${item.id}`)}
                      style={{
                        position: "absolute",
                        right: 24,
                        top: 24,
                        zIndex: 100,
                      }}
                    >
                      <View
                        style={{
                          borderWidth: 1,
                          width: 45,
                          height: 30,
                          justifyContent: "center",
                          alignItems: "center",
                          borderRadius: 6,
                          backgroundColor: "#78a6f1ff",
                          borderColor: "#698ecaff",
                        }}
                      >
                        <Pen width={16} fill={"#fff"} stroke={"#fff"} />
                      </View>
                    </TouchableOpacity>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 16,
                      }}
                    >
                      <LinearGradient
                        colors={["#60a5fa", "#2563eb"]}
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: 100,
                          backgroundColor: "black",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <User stroke={"white"} size={20} />
                      </LinearGradient>
                      <View>
                        <Text
                          style={{
                            fontWeight: 600,
                            fontSize: 18,
                            color: "#1f2937",
                            letterSpacing: 0.5,
                          }}
                        >
                          {item.name}
                        </Text>
                        <Text
                          style={{
                            fontSize: 16,
                            color: "#6b7280",
                            letterSpacing: 0.5,
                          }}
                        >
                          {item.username}
                        </Text>
                      </View>
                    </View>
                    <View style={{ marginTop: 16 }}>
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          gap: 12,
                        }}
                      >
                        <Mail stroke={"#3b82f6"} size={18} />
                        <Text
                          style={{
                            color: "#4b5563",
                            fontWeight: "500",
                            fontSize: 16,
                            letterSpacing: 0.5,
                          }}
                        >
                          {item.email}
                        </Text>
                      </View>
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          gap: 12,
                          marginTop: 10,
                        }}
                      >
                        <Building stroke={"#a855f7"} size={18} />
                        <Text
                          style={{
                            color: "#4b5563",
                            fontWeight: "500",
                            fontSize: 16,
                            letterSpacing: 0.5,
                          }}
                        >
                          {item.company.name.replace("-", " ")}
                        </Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                </Link>
              );
            })}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

export default SeeUser;

const styles = StyleSheet.create({
  main: {
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 100,
  },
  logoBox: {
    width: 96,
    height: 96,
    borderRadius: 24,
    boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
    justifyContent: "center",
    alignItems: "center",
  },
  usersBox: {
    width: "90%",
    marginTop: 24,
    gap: 16,
  },
  userBox: {
    position: "relative",
    width: "100%",
    minHeight: 140,
    backgroundColor: "#ffffffcc",
    boxShadow:
      "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    padding: 24,
    borderColor: "#ffffff33",
    borderWidth: 1,
    borderRadius: 16,
  },
  searchInput: {
    borderWidth: 1,
    borderRadius: 12,
    marginTop: 32,
    width: "90%",
    height: 60,
    backgroundColor: "#ffffffcc",
    boxShadow:
      "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    fontSize: 20,
    paddingLeft: 30,
  },
});
