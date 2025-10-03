import AddBoxes from "@/components/AddBoxes";
import Header from "@/components/header";
import { addUser } from "@/redux/manageUsers";
import { LinearGradient } from "expo-linear-gradient";
import {
  Building,
  Globe,
  MapPin,
  Phone,
  Plus,
  User,
  UserPlus,
} from "lucide-react-native";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch } from "react-redux";

const boxes = [
  {
    Icon: User,
    fill: "#3b82f6",
    stroke: "#ffffff00",
    title: "Basic Information",
    inputs: [
      {
        name: "name",
        text: "Full Name",
        placeholder: "Enter full name",
      },
      {
        name: "username",
        text: "Username",
        placeholder: "Enter username",
      },
      {
        name: "email",
        text: "Email Address",
        type: "email-address",
        placeholder: "Enter email address",
      },
    ],
  },
  {
    Icon: MapPin,
    fill: "#a855f7",
    stroke: "#fff",
    title: "Address Information",
    inputs: [
      {
        name: "street",
        text: "Street",
        placeholder: "Enter street address",
      },
      {
        name: "suite",
        text: "Suite",
        placeholder: "Enter suite/apartment",
      },
      {
        type: "flexed",
        flexedInputs: [
          {
            name: "city",
            text: "City",
            placeholder: "City",
          },
          {
            name: "zipcode",
            text: "Zipcode",
            type: "number-pad",
            placeholder: "Zipcode",
          },
        ],
      },
    ],
  },
  {
    Icon: Globe,
    fill: "#fff",
    stroke: "#6366f1",
    title: "Geographic Coordinates",
    inputs: [
      {
        type: "flexed",
        flexedInputs: [
          {
            name: "lat",
            text: "Latitude",
            type: "numbers-and-punctuation",
            placeholder: "Latitude",
          },
          {
            name: "lng",
            text: "Longitude",
            type: "numbers-and-punctuation",
            placeholder: "Longitude",
          },
        ],
      },
    ],
  },
  {
    Icon: Phone,
    fill: "#22c55e",
    stroke: "#ffffff00",
    title: "Contact Information",
    inputs: [
      {
        name: "phone",
        text: "Phone Number",
        type: "numbers-and-punctuation",
        placeholder: "Enter phone number",
      },
      {
        name: "website",
        text: "Website",
        placeholder: "Enter website URL",
      },
    ],
  },
  {
    Icon: Building,
    fill: "#ffffff00",
    stroke: "#f97316",
    title: "Company Information",
    inputs: [
      {
        name: "compName",
        text: "Company Name",
        placeholder: "Enter company name",
      },
      {
        name: "catchPhrase",
        text: "Catch Phrase",
        placeholder: "Enter company catch phrase",
      },
      {
        name: "bs",
        text: "Business Descripiton",
        placeholder: "Enter business descripiton",
      },
    ],
  },
];

const AddUser = () => {
  const dispatch = useDispatch();
  const [user, setUser] = useState({
    name: "Bleart",
    username: "test",
    email: "test@tset.com",
    street: "test",
    suite: "test",
    city: "test",
    zipcode: "test",
    lat: "test",
    lng: "test",
    phone: "test",
    website: "test",
    compName: "test",
    catchPhrase: "test",
    bs: "test",
  });

  function handleUserValueChange(objKey: any, value: any) {
    setUser((prev) => ({ ...prev, [objKey]: value }));
  }

  function handleSubmit() {
    let error = [];
    if (user.name.trim() === "") {
      const message = "Name is empty";
      error.push({ message, type: "name" });
    }
    if (user.email.trim() === "") {
      const message = "Email is empty";
      error.push({ message, type: "email" });
    } else if (!user.email.includes("@")) {
      const message = "You need a proper Email Address";
      error.push({ message, type: "email" });
    }

    if (error.length === 0) {
      const fixedObj = {
        name: user.name,
        username: user.username,
        email: user.email,
        address: {
          street: user.street,
          suite: user.suite,
          city: user.city,
          zipcode: user.zipcode,
          geo: {
            lat: user.lat,
            lng: user.lng,
          },
        },
        phone: user.phone,
        website: user.website,
        company: {
          name: user.compName,
          catchPhrase: user.catchPhrase,
          bs: user.bs,
        },
      };
      dispatch(addUser(fixedObj));
    } else {
      console.log(error);
      return;
    }
  }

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
        <ScrollView contentContainerStyle={styles.main}>
          <Header Icon={() => <UserPlus stroke={"#f3f3f3"} width={28} />}>
            <Text
              style={{
                textAlign: "center",
                fontSize: 30,
                fontWeight: 700,
              }}
            >
              Add New User
            </Text>
          </Header>
          <View style={styles.boxWrapper}>
            {boxes.map((item, idx) => (
              <AddBoxes
                key={idx}
                item={item}
                userValues={user}
                onChangeFn={handleUserValueChange}
              />
            ))}
          </View>

          <TouchableOpacity
            style={{
              boxShadow:
                "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1), 0 0 0 1px rgb(59 130 246 / 0.25)",
              marginTop: 28,
              width: "90%",
              borderRadius: 12,
            }}
            activeOpacity={0.6}
            onPress={handleSubmit}
          >
            <LinearGradient
              colors={["#3b82f6", "#9333ea"]}
              start={{ x: 0, y: 1 }}
              end={{ x: 1, y: 0 }}
              style={{
                width: "100%",
                height: 60,
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "row",
                gap: 8,
                borderRadius: 12,
              }}
            >
              <Plus stroke={"#fff"} width={20} strokeWidth={3} />
              <Text style={{ color: "white", fontWeight: "600", fontSize: 20 }}>
                Add User
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

export default AddUser;

const styles = StyleSheet.create({
  main: {
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 100,
  },
  boxWrapper: {
    width: "90%",
    marginTop: 32,
    gap: 16,
  },
});
