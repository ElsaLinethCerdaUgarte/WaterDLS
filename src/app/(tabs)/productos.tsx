import { SafeAreaView } from "react-native-safe-area-context";
import { ProductRepository } from "../../database/repositories/productRepository";
import { Alert, Button, FlatList, StyleSheet, Text, View } from "react-native";
import { useCallback, useEffect, useState } from "react";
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
            loadProductos(); // Recargar la lista después de eliminar
          },
        },
      ]
    );
  };

  const loadProductos = async () => {
    const data = (await ProductRepository.getAll()) as Producto[];
    setProductos(data);
  };

  useFocusEffect(
    useCallback(() => {
      loadProductos();
    }, [])
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Productos</Text>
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
      />
    </SafeAreaView>
  );

  // return (
  //   <View>
  //     <Text>Productos</Text>
  //     <Button title="Crear producto" onPress={crearProducto} />
  //   </View>
  // );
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
});
