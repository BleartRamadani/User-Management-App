import { updateUser } from "@/redux/manageUsers";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import {
  ArrowLeft,
  Building,
  Globe,
  MapPin,
  Pen,
  Phone,
  User,
  UserPlus,
} from "lucide-react-native";
import { useState } from "react";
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
import AddBoxes from "./AddBoxes";
import Header from "./header";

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

const UpdateUserComp = ({ specificUser }: any) => {
  const dispatch = useDispatch();
  const [user, setUser] = useState({
    name: specificUser.name,
    username: specificUser.username,
    email: specificUser.email,
    street: specificUser.address.street,
    suite: specificUser.address.suite,
    city: specificUser.address.city,
    zipcode: specificUser.address.zipcode,
    lat: specificUser.address.geo.lat,
    lng: specificUser.address.geo.lng,
    phone: specificUser.phone,
    website: specificUser.website,
    compName: specificUser.company.name,
    catchPhrase: specificUser.company.catchPhrase,
    bs: specificUser.company.bs,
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
        id: specificUser.id,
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
      
      dispatch(updateUser(fixedObj));
      router.back()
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
              Update User
            </Text>
          </Header>
          <View style={styles.boxWrapper}>
            {boxes.map((item, idx) => (
              <AddBoxes
                key={idx}
                item={item}
                onChangeFn={handleUserValueChange}
                userValues={user}
              />
            ))}
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={handleSubmit}
            activeOpacity={0.6}
          >
            <Pen width={20} fill={"#0A5C0A"} stroke={"#0A5C0A"} />
            <Text style={{ color: "#0A5C0A", fontWeight: "600", fontSize: 20 }}>
              Update User
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
          style={styles.backBtn}
          activeOpacity={0.6}
          onPress={() => router.back()}
        >
          <ArrowLeft width={24} stroke={"#374151"} />
        </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

export default UpdateUserComp;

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
  button: {
    flexDirection: "row",
    width: "90%",
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 28,
    borderRadius: 12,
    gap: 8,
    backgroundColor: "#F0F9F0",
    borderWidth: 1,
    borderColor: "#e4fde4ff",
  },
  backBtn: {
    position: "absolute",
    width: 48,
    height: 48,
    backgroundColor: "#ffffffcc",
    top: 120,
    left: 24,
    borderWidth: 1,
    borderColor: "#ffffffcc",
    borderRadius: 12,
    boxShadow:
      "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    justifyContent: "center",
    alignItems: "center",
  },
});
