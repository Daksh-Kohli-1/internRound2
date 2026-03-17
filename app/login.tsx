import { View, Text, TextInput, Button, Alert } from "react-native";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { router } from "expo-router";

export default function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {

        try {

            await signInWithEmailAndPassword(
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

        <View style={{
            flex: 1,
            justifyContent: "center",
            padding: 20
        }}>

            <Text style={{
                fontSize: 30,
                marginBottom: 20,
                textAlign: "center"
            }}>
                Login
            </Text>

            <TextInput
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                style={{
                    borderWidth: 1,
                    marginBottom: 10,
                    padding: 10,
                    borderRadius: 5
                }}
            />

            <TextInput
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                style={{
                    borderWidth: 1,
                    marginBottom: 10,
                    padding: 10,
                    borderRadius: 5
                }}
            />

            <Button
                title="Login"
                onPress={handleLogin}
            />

            <Button
                title="Signup"
                onPress={() => router.push("/signup")}
            />

            <Button
                title="Forgot password"
                onPress={() => router.push("/reset")}
            />

        </View>

    );
}