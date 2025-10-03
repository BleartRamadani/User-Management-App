import { Tabs } from "expo-router";
import { ClipboardMinus, Plus, Users } from "lucide-react-native";
import { View } from "react-native";

function TabStyle({ focused, children }) {
  if (focused) {
    return (
      <View
        className="bg-[#324056] w-20 h-16 my-auto rounded-lg justify-center items-center"
        style={{
          backgroundColor: "#324056",
          width: 80,
          height: 48,
          marginVertical: "auto",
          borderRadius: 12,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {children}
      </View>
    );
  }

  return (
    <View
      className="w-20 h-16 my-auto justify-center items-center"
      style={{
        width: 80,
        height: 48,
        marginVertical: "auto",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {children}
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarItemStyle: {
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: 10,
        },
        tabBarStyle: {
          backgroundColor: "#1f2937",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          title: "Home",
          tabBarIcon: ({ focused }) => (
            <TabStyle focused={focused}>
              <ClipboardMinus
                color={focused ? "#f3f3f3" : "#f3f3f3b6"}
                size={25}
              />
            </TabStyle>
          ),
        }}
      />
      <Tabs.Screen
        name="add-user"
        options={{
          headerShown: false,
          title: "add-user",
          tabBarIcon: ({ focused }) => (
            <TabStyle focused={focused}>
              <Plus color={focused ? "#f3f3f3" : "#f3f3f3b6"} size={25} />
            </TabStyle>
          ),
        }}
      />
      <Tabs.Screen
        name="see-users"
        options={{
          tabBarShowLabel: false,
          headerShown: false,
          title: "see-users",
          tabBarIcon: ({ focused }) => (
            <TabStyle focused={focused}>
              <Users color={focused ? "#f3f3f3" : "#f3f3f3b6"} size={25} />
            </TabStyle>
          ),
        }}
      />
    </Tabs>
  );
}
