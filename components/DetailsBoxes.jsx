import { StyleSheet, Text, View } from "react-native";

const DetailsBoxes = ({ item }) => {
  const { Icon, title, infos } = item;
  return (
    <View style={styles.box}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
          marginBottom: 16,
        }}
      >
        <Icon width={25} fill={item.fill} stroke={item.stroke} />
        <Text
          style={{
            fontWeight: "600",
            fontSize: 20,
            color: "#1f2937",
          }}
        >
          {title}
        </Text>
      </View>
      <View style={{ gap: 16 }}>
        {infos.map((info, infIdx) => {
          const isFlexedInfo = info.flexedInfos;

          if (!isFlexedInfo) {
            return <CustomInfo info={info} key={infIdx} />;
          } else if (isFlexedInfo) {
            return <FlexedInfo info={info} key={infIdx} />;
          }
        })}
      </View>
    </View>
  );
};

export default DetailsBoxes;

function CustomInfo({ info }) {
  const isCatchPhrase = info.type === "Catch Phrase";
  return (
    <View>
      <Text style={styles.name}>{info.type}</Text>
      <Text
        style={{
          ...styles.info,
          fontStyle: isCatchPhrase ? "italic" : "normal",
        }}
      >
        {info.info}
      </Text>
    </View>
  );
}

function FlexedInfo({ info }) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
      {info.flexedInfos.map((flexInfo, flInfIdx) => (
        <View key={flInfIdx} style={{ width: "48%" }}>
          <Text style={styles.name}>{flexInfo.type}</Text>
          <Text style={styles.info}>{flexInfo.info}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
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

  name: {
    color: "#374151",
    fontWeight: "500",
    fontSize: 16,
    marginBottom: 6,
  },

  info: {
    fontSize: 20,
    fontWeight: "600",
  },
});
