import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import InputFiled from "../../components/InputFiled";
import { useEffect, useState } from "react";
import { ProductRepository } from "../../database/repositories/productRepository";
import { router, useLocalSearchParams } from "expo-router";

interface Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
}

export default function EditarProductos() {
  const { id } = useLocalSearchParams();
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");

  const validar = () => {
    if (!nombre.trim()) {
      Alert.alert("Error", "El nombre del producto es obligatorio.");
      return false;
    }
    if (!precio.trim() || isNaN(Number(precio)) || Number(precio) <= 0) {
      Alert.alert("Error", "El precio debe ser un número mayor que 0.");
      return false;
    }
    if (!stock.trim() || isNaN(Number(stock)) || Number(stock) < 0) {
      Alert.alert(
        "Error",
        "El stock debe ser un número mayor que o igual a 0."
      );
      return false;
    }
    return true;
  };

  const guardar = async () => {
    if (!validar()) return;
    try {
      const isUnique = await ProductRepository.isNameUnique(nombre, Number(id));
      if (!isUnique) {
        Alert.alert(
          "Error",
          "El nombre del producto ya existe. Por favor, elige otro."
        );
        return;
      }

      await ProductRepository.update(
        Number(id),
        nombre,
        Number(precio),
        Number(stock)
      );
      Alert.alert("Éxito", "Producto actualizado exitosamente.");
    } catch (error) {
      Alert.alert("Error", "Hubo un error al actualizar el producto.");
    }
    router.back();
  };

  useEffect(() => {
    const loadProducto = async () => {
      if (id) {
        const producto = (await ProductRepository.getById(
          Number(id)
        )) as Producto;

        if (producto) {
          setNombre(producto.nombre);
          setPrecio(producto.precio.toString());
          setStock(producto.stock.toString());
        }
      }
    };
    loadProducto();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Editar Producto</Text>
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

      <View style={styles.buttonWrapper}>
        <TouchableOpacity style={styles.roundedButton} onPress={guardar}>
          <Text style={styles.buttonText}>ACTUALIZAR PRODUCTO</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#E1F5FE",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 40,
    textAlign: "center",
    color: "#0288D1",
  },
  buttonWrapper: {
    marginTop: 30,
    alignItems: "center",
  },
  roundedButton: {
    backgroundColor: "#0288D1",
    width: "100%",
    height: 50,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
