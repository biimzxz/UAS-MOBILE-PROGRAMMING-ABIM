import { StyleSheet, Text, View, ImageBackground } from "react-native";
import React, { useState } from "react";
import { TextInput, Button } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../Type";

type LoginNavigation = StackNavigationProp<RootStackParamList, "Login">;

export default function LoginScreen() {
  const navigator = useNavigation<LoginNavigation>();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [hidePassword, setHidePassword] = useState(true);

  const handleSubmit = async () => {
    const url = "http://localhost:3000/login";
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: username,
          password: password,
        }),
      });

      const response = await res.json();
      if (!res.ok) {
        console.log(response.message);
        alert(response.message || "Login gagal!");
        return;
      }
      navigator.replace("Home", response);
    } catch (error) {
      console.log(error);
      alert("Terjadi kesalahan koneksi ke server.");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ImageBackground
        source={{
          uri: "https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=800&q=60",
        }}
        style={styles.background}
        blurRadius={5}
      >
        <View style={styles.overlay}>
          <View style={styles.container}>
            <Text style={styles.header}>biimzxz store</Text>

            <TextInput
              style={styles.input}
              label="Email"
              mode="outlined"
              onChangeText={(text) => setUsername(text)}
            />

            <TextInput
              style={styles.input}
              label="Password"
              mode="outlined"
              secureTextEntry={hidePassword}
              right={
                <TextInput.Icon
                  onPress={() => setHidePassword(!hidePassword)}
                  icon={hidePassword ? "eye" : "eye-off"}
                />
              }
              onChangeText={(text) => setPassword(text)}
            />

            <Button
              style={styles.button}
              icon="login"
              mode="contained"
              onPress={() => handleSubmit()}
            >
              Login
            </Button>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    width: 340,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 16,
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 5,
  },
  header: {
    fontWeight: "bold",
    color: "#001c9b",
    fontSize: 28,
    marginBottom: 20,
  },
  input: {
    height: 50,
    width: "100%",
    marginBottom: 15,
  },
  button: {
    marginTop: 10,
    width: 250,
    backgroundColor: "#001c9b",
    borderRadius: 8,
  },
});
