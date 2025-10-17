import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { useRoute, RouteProp, useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "../Type";
import { StackNavigationProp } from "@react-navigation/stack";
import { Button } from "react-native-paper";

export default function HomeScreen() {
  type HomeNavigation = StackNavigationProp<RootStackParamList, "Home">;

  const navigator = useNavigation<HomeNavigation>();

  const getProduct = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:3000/product/${id}`);
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const detailProduct = await res.json();
      navigator.navigate("Product", detailProduct);
    } catch (error) {
      console.error("Failed to fetch product:");
      return null;
    }
  };

  const getUser = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:3000/user/${id}`);
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const detailUser = await res.json();
      navigator.navigate("User", detailUser);
    } catch (error) {
      console.error("Failed to fetch user:");
      return null;
    }
  };

  const route = useRoute<RouteProp<RootStackParamList, "Home">>();
  const data = route.params;
  const user = data.user;
  const product = data.product;

  return (
    <View style={styles.screen}>
      {/* HEADER */}
      <View style={styles.head}>
        <Text style={styles.appName}>Biimzxz App</Text>
        <Text style={styles.welcomeText}>
          Selamat datang, Pengguna biimzxz App!
        </Text>
      </View>

      {/* KONTEN */}
      <View style={styles.container}>
        {/* CARD USER */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>👤 List User</Text>
          <FlatList
            style={styles.list}
            data={user}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.item}
                onPress={() => getUser(item.id)}
              >
                <Text style={styles.itemText}>{item.name}</Text>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* CARD PRODUCT */}
        <View style={styles.card}>
          <Text style={[styles.cardTitle, { color: "#e74c3c" }]}>📦 List Product</Text>
          <FlatList
            style={styles.list}
            data={product}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[styles.item, { backgroundColor: "#e74c3c" }]}
                onPress={() => getProduct(item.id)}
              >
                <Text style={styles.itemText}>{item.name}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </View>

      {/* LOGOUT BUTTON */}
      <Button
        style={styles.button}
        icon="logout"
        mode="contained"
        onPress={() => navigator.replace("Login")}
      >
        Logout
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f4f6fc",
  },
  head: {
    marginTop: 40,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  appName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#001c9b",
  },
  welcomeText: {
    textAlign: "center",
    color: "#555",
    marginTop: 5,
    fontSize: 15,
  },
  container: {
    flexDirection: "row",
    marginTop: 25,
    paddingHorizontal: 15,
  },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 15,
    marginHorizontal: 5,
    padding: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "purple",
    textAlign: "center",
    marginBottom: 10,
  },
  list: {
    maxHeight: 260,
  },
  item: {
    backgroundColor: "#001c9b",
    borderRadius: 10,
    padding: 10,
    marginVertical: 4,
  },
  itemText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
    textAlign: "center",
  },
  button: {
    alignSelf: "center",
    marginTop: 40,
    width: 200,
    borderRadius: 10,
    backgroundColor: "#001c9b",
  },
});
