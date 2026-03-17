import { View, Text, Button } from "react-native";
import { signOut } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { router } from "expo-router";

export default function Home() {

  const logout = async () => {

    await signOut(auth);

    router.replace("/login");

  };

  return (

    <View style={{ marginTop: 100 }}>

      <Text>Home Screen</Text>

      <Button
        title="Logout"
        onPress={logout}
      />

    </View>

  );
}