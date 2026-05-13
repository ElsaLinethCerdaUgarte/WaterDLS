import { SafeAreaView } from "react-native-safe-area-context";
import { ProductRepository } from "../../database/repositories/productRepository";
import {
  Alert,
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
} from "react-native";
import { useCallback, useState } from "react";
import { router, useFocusEffect } from "expo-router";
import { ManagementCard } from "../../components/ManagementCard";
import { MaterialIcons } from "@expo/vector-icons";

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
        { text: "Cancelar", style: "cancel" },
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

      {/* Solo se actualiza el buscador */}
      <View style={styles.searchSection}>
        <MaterialIcons
          name="search"
          size={24}
          color="#0288D1"
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar por nombre..."
          value={busqueda}
          onChangeText={handleSearch}
          placeholderTextColor="#666"
        />
        {busqueda.length > 0 && (
          <TouchableOpacity onPress={() => handleSearch("")}>
            <MaterialIcons name="close" size={20} color="#666" />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.mainButton}
          onPress={() => router.push("/productos/crear")}
        >
          <Text style={styles.mainButtonText}>NUEVO PRODUCTO</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={productos}
        keyExtractor={(item: Producto) => item.id.toString()}
        renderItem={({ item }) => (
          <ManagementCard
            id={item.id}
            title={item.nombre}
            details={[
              { label: "Precio", value: `C$${item.precio.toFixed(2)}` },
              {
                label: "Stock",
                value: item.stock,
                highlight: item.stock <= 5,
              },
            ]}
            onEdit={(id) => router.push(`/productos/editar?id=${id}`)}
            onDelete={eliminarProducto}
          />
        )}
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
    fontSize: 24,
    fontWeight: "bold",
    color: "#01579B",
    marginBottom: 2,
  },
  searchSection: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#0288D1",
    borderRadius: 10,
    marginVertical: 10,
    paddingHorizontal: 10,
  },
  searchIcon: {
    marginRight: 5,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 16,
    color: "#333",
  },
  buttonContainer: {
    marginVertical: 15,
  },
  mainButton: {
    backgroundColor: "#0288D1",
    borderRadius: 10,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  mainButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
});
