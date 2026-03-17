import { View, Text, TextInput, Button, Alert } from "react-native";
import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { router } from "expo-router";

export default function Signup() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {

    if (!email || !password) {
      Alert.alert("Enter email and password");
      return;
    }

    try {

      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      router.replace("/home");

    } catch (e: any) {
      Alert.alert(e.message);
    }

  };

  return (

    <View style={{ padding: 20, marginTop: 100 }}>

      <Text>Signup</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Button
        title="Signup"
        onPress={handleSignup}
      />

      <Button
        title="Go to Login"
        onPress={() => router.push("/login")}
      />

    </View>

  );
}