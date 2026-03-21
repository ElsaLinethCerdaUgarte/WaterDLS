import { Button, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import InputFiled from "../../components/InputFiled";
import { useState } from "react";

export default function CrearProductos() {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");

  const guardar = () => {};

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Nuevo Producto</Text>
      <InputFiled
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
      />
      <InputFiled
        placeholder="Precio"
        value={precio}
        onChangeText={setPrecio}
      />
      <InputFiled placeholder="Stock" value={stock} onChangeText={setStock} />

      <Button title="Guardar Producto" onPress={guardar} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: "#E1F5FE",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 40,
    textAlign: "center",
    color: "#0288D1",
  },
});
