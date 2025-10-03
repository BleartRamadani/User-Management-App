import DetailsBoxes from "@/components/DetailsBoxes";
import Header from "@/components/header";
import { removeUser } from "@/redux/manageUsers";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ArrowLeft,
  Building,
  Globe,
  MapPin,
  Phone,
  Trash2,
  User,
} from "lucide-react-native";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

export default function DetailsScreen() {
  const dispatch = useDispatch();
  const users = useSelector((state: any) => state.users.list);
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const specificUser = users.filter((user: any) => `${user.id}` === id)[0];

  const boxes = [
    {
      Icon: User,
      fill: "#3b82f6",
      stroke: "#ffffff00",
      title: "Basic Information",
      infos: [
        { type: "Full Name", info: specificUser.name },
        { type: "Username", info: specificUser.username },
        { type: "Email Address", info: specificUser.email },
      ],
    },
    {
      Icon: MapPin,
      fill: "#a855f7",
      stroke: "#fff",
      title: "Address Information",
      infos: [
        { type: "Street", info: specificUser.address.street },
        { type: "Suite", info: specificUser.address.suite },
        {
          flexedInfos: [
            { type: "City", info: specificUser.address.city },
            { type: "Zipcode", info: specificUser.address.zipcode },
          ],
        },
      ],
    },
    {
      Icon: Globe,
      fill: "#fff",
      stroke: "#6366f1",
      title: "Geographic Coordinates",
      infos: [
        {
          flexedInfos: [
            { type: "Latitude", info: specificUser.address.geo.lat },
            { type: "Longitude", info: specificUser.address.geo.lng },
          ],
        },
      ],
    },
    {
      Icon: Phone,
      fill: "#22c55e",
      stroke: "#ffffff00",
      title: "Contact Information",
      infos: [
        { type: "Phone Number", info: specificUser.phone },
        { type: "Website", info: specificUser.website },
      ],
    },
    {
      Icon: Building,
      fill: "#ffffff00",
      stroke: "#f97316",
      title: "Company Information",
      infos: [
        { type: "Company Name", info: specificUser.company.name },
        { type: "Catch Phrase", info: specificUser.company.catchPhrase },
        { type: "Business Description", info: specificUser.company.bs },
      ],
    },
  ];

  function handleGoBack() {
    router.back();
  }

  function handleDelete() {
    handleGoBack()
    setTimeout(() => {
    dispatch(removeUser(specificUser.id));
  }, 50);
  }
  return (
    <LinearGradient
      colors={["#dbeafe", "#e0e7ff", "#faf5ff"]}
      style={{ flex: 1 }}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <ScrollView contentContainerStyle={styles.main}>
        <TouchableOpacity
          style={styles.backBtn}
          activeOpacity={0.6}
          onPress={handleGoBack}
        >
          <ArrowLeft width={24} stroke={"#374151"} />
        </TouchableOpacity>
        <Header Icon={() => <User stroke={"#f3f3f3"} width={28} />}>
          <Text
            style={{
              textAlign: "center",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            User Details
          </Text>
        </Header>
        <View style={styles.boxWrapper}>
          {boxes.map((item, idx) => (
            <DetailsBoxes key={idx} item={item} />
          ))}
        </View>
        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.6}
          onPress={handleDelete}
        >
          <Trash2 width={20} stroke={"#dc2626"} />
          <Text style={{ color: "#dc2626", fontWeight: "600", fontSize: 20 }}>
            Remove User
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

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
    backgroundColor: "#fef2f2",
    borderWidth: 1,
    borderColor: "#fecaca",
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
