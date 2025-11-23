import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: "#ffd33d",
                headerStyle: {
                    backgroundColor: "#25292e",
                },
                headerShadowVisible: false,
                headerTintColor: "#fff",
                tabBarStyle: {
                    backgroundColor: "#25292e",
                }
            }}
        >
            <Tabs.Screen name="index" options={{ title: "Sticker Smash", tabBarIcon: ({focused, color}) =>
                    <Ionicons name={focused ? "home-sharp" : "home-outline"} size={30} color={color} />
            }}/>
            <Tabs.Screen name="about" options={{ title: "About", tabBarIcon: ({focused, color}) =>
                    <Ionicons name={focused ? "information-circle-sharp" : "information-circle-outline"} size={30} color={color} />
            }}/>
            <Tabs.Screen name="not-found" options={{ title: "Oops! Not Found" }} />
        </Tabs>
    );
}
