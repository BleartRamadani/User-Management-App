import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

const AddBoxes = ({ item, userValues, onChangeFn }) => {
  const { Icon, title, inputs } = item;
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
      <View style={{ gap: 12 }}>
        {inputs.map((input, inpIdx) => {
          // @ts-ignore
          const isFlexedInput = input.flexedInputs;

          if (!isFlexedInput) {
            return (
              <CustomInput
                key={inpIdx}
                input={input}
                userValues={userValues}
                onChangeFn={onChangeFn}
              />
            );
          } else if (isFlexedInput) {
            return (
              <FlexedInputs
                key={inpIdx}
                input={input}
                userValues={userValues}
                onChangeFn={onChangeFn}
              />
            );
          }
        })}
      </View>
    </View>
  );
};

export default AddBoxes;

function CustomInput({ input, userValues, onChangeFn }) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View>
      <Text style={styles.label}>{input.text}</Text>
      <TextInput
        style={{
          ...styles.input,
          borderColor: isFocused ? "transparent" : "#e5e7eb",
          boxShadow: isFocused ? "0 0 0 2px #3b82f6" : "0 0 0 0 #ffffff00",
          minHeight: input.name !== "bs" ? 50 : 120,
        }}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onChangeText={(text) => onChangeFn(input.name, text)}
        value={userValues[input.name]}
        placeholder={input.placeholder}
        placeholderTextColor="gray"
        keyboardType={input.type ? input.type : "default"}
        multiline={input.name === "bs"}
      />
    </View>
  );
}

function FlexedInputs({ input, userValues, onChangeFn }) {
  const [isFocused, setIsFocused] = useState("");
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
      }}
    >
      {input.flexedInputs.map((flexedInput, flInpIdx) => (
        <View key={flInpIdx} style={{ width: "48%" }}>
          <Text style={styles.label}>{flexedInput.text}</Text>
          <TextInput
            style={{
              ...styles.input,
              borderColor:
                isFocused === flexedInput.name ? "transparent" : "#e5e7eb",
              boxShadow:
                isFocused === flexedInput.name
                  ? "0 0 0 2px #3b82f6"
                  : "0 0 0 0 #ffffff00",
              height: 50,
            }}
            onFocus={() => setIsFocused(flexedInput.name)}
            onBlur={() => setIsFocused("")}
            onChangeText={(text) => onChangeFn(flexedInput.name, text)}
            value={userValues[flexedInput.name]}
            placeholder={flexedInput.placeholder}
            placeholderTextColor="gray"
            keyboardType={flexedInput.type ? flexedInput.type : "default"}
          />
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

  label: {
    color: "#374151",
    fontWeight: "500",
    fontSize: 17,
    marginBottom: 8,
  },

  input: {
    backgroundColor: "#f9fafb",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderRadius: 12,
    fontSize: 16,
    color: "black",
  },
});
