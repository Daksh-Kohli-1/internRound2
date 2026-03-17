import { View, Text, TextInput, Button, Alert } from "react-native";
import { useState } from "react";
import { auth } from "../firebaseConfig";
import {
  PhoneAuthProvider,
  signInWithCredential
} from "firebase/auth";

export default function OTP() {

  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");

  const sendOTP = async () => {
    Alert.alert("OTP requires real device + recaptcha");
  };

  const verifyOTP = async () => {
    Alert.alert("OTP verify not fully implemented");
  };

  return (

    <View style={{
      flex:1,
      justifyContent:"center",
      padding:20
    }}>

      <Text>OTP Login</Text>

      <TextInput
        placeholder="Phone"
        value={phone}
        onChangeText={setPhone}
        style={{borderWidth:1,marginBottom:10}}
      />

      <Button title="Send OTP" onPress={sendOTP} />

      <TextInput
        placeholder="OTP"
        value={code}
        onChangeText={setCode}
        style={{borderWidth:1,marginTop:10}}
      />

      <Button title="Verify OTP" onPress={verifyOTP} />

    </View>

  );

}