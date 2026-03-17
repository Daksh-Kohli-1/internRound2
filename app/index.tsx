import { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import { router } from "expo-router";
import { auth } from "../firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";

export default function Index() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, (user) => {

      if (user) {
        router.replace("/home");
      } else {
        router.replace("/login");
      }

      setLoading(false);
    });

    return unsubscribe;

  }, []);

  if (loading) {
    return (
      <View style={{ marginTop: 100 }}>
        <ActivityIndicator />
      </View>
    );
  }

  return null;
}