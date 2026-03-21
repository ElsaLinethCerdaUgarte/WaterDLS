import { SafeAreaView } from "react-native-safe-area-context";
import { ProductRepository } from "../../database/repositories/productRepository";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";
import { useEffect, useState } from "react";
import { ProductCard } from "../../components/ProductCard";

interface Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
}

export default function Productos() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const crearProducto = () => {
    ProductRepository.create("Botella Agua 500ml", 20, 100);
    console.log("Producto creado");
  };

  const loadProductos = async () => {
    const data = (await ProductRepository.getAll()) as Producto[];
    setProductos(data);
  };

  useEffect(() => {
    loadProductos();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Productos</Text>
      <FlatList
        data={productos}
        keyExtractor={(item: Producto) => item.id.toString()}
        renderItem={({ item }) => <ProductCard />}
      />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f4f4f4",
    flex: 1,
    padding: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
