import { View, Text, TextInput, Button, Alert } from "react-native";
import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebaseConfig";

export default function Reset() {

  const [email, setEmail] = useState("");

  const handleReset = async () => {

    try {

      await sendPasswordResetEmail(
        auth,
        email
      );

      Alert.alert("Reset email sent");

    } catch (e: any) {
      Alert.alert(e.message);
    }

  };

  return (

    <View style={{
      flex:1,
      justifyContent:"center",
      padding:20
    }}>

      <Text>Password Reset</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{
          borderWidth:1,
          padding:10,
          marginBottom:10
        }}
      />

      <Button
        title="Send reset email"
        onPress={handleReset}
      />

    </View>

  );

}