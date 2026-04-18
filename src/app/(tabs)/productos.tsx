import { SafeAreaView } from "react-native-safe-area-context";
import { ProductRepository } from "../../database/repositories/productRepository";
import {
  Alert,
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
} from "react-native";
import { useCallback, useState } from "react";
import { ProductCard } from "../../components/ProductCard";
import { router, useFocusEffect } from "expo-router";

interface Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
}

export default function Productos() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [busqueda, setBusqueda] = useState("");

  const eliminarProducto = async (id: number) => {
    Alert.alert(
      "Eliminar Producto",
      "¿Estás seguro de que deseas eliminar este producto?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: async () => {
            await ProductRepository.delete(id);
            loadProductos();
          },
        },
      ]
    );
  };

  const loadProductos = async () => {
    const data = (await ProductRepository.getAll()) as Producto[];
    setProductos(data);
  };

  const handleSearch = async (text: string) => {
    setBusqueda(text);
    if (text.trim()) {
      const resultados = (await ProductRepository.search(
        text.trim()
      )) as Producto[];
      setProductos(resultados);
    } else {
      loadProductos();
    }
  };

  useFocusEffect(
    useCallback(() => {
      setBusqueda("");
      loadProductos();
    }, [])
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Productos</Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Buscar por nombre..."
        value={busqueda}
        onChangeText={handleSearch}
      />

      <Button
        title="Nuevo Producto"
        onPress={() => router.push("/productos/crear")}
      />

      <FlatList
        data={productos}
        keyExtractor={(item: Producto) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onDelete={eliminarProducto}
            onEdit={(id) => router.push(`/productos/editar?id=${id}`)}
          />
        )}
        style={{ marginTop: 10 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#E1F5FE",
    flex: 1,
    padding: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2C2C2C",
  },
  searchInput: {
    borderWidth: 2,
    borderColor: "#0288D1",
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#fff",
    marginVertical: 10,
  },
});
