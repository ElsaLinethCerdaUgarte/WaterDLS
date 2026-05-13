import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { ProductRepository } from "../database/repositories/productRepository";

export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
}

interface ProductoSearchProps {
  onAdd: (producto: Producto) => void;
}

export default function ProductoSearch({ onAdd }: ProductoSearchProps) {
  const [query, setQuery] = useState("");
  const [resultados, setResultados] = useState<Producto[]>([]);

  const handleSearch = async (text: string) => {
    setQuery(text);
    if (text.trim()) {
      const matches = await ProductRepository.search(text.trim());
      setResultados(matches as Producto[]);
    } else {
      setResultados([]);
    }
  };

  const handleAdd = (producto: Producto) => {
    onAdd(producto);
    setQuery("");
    setResultados([]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Agregar Producto</Text>
      <View style={styles.searchSection}>
        <MaterialIcons name="search" size={20} color="#0288D1" style={styles.searchIcon} />
        <TextInput
          style={styles.input}
          placeholder="Buscar producto por nombre..."
          placeholderTextColor="#999"
          value={query}
          onChangeText={handleSearch}
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => handleSearch("")}>
            <MaterialIcons name="close" size={18} color="#999" />
          </TouchableOpacity>
        )}
      </View>

      {resultados.length > 0 && (
        <ScrollView
          style={styles.dropdown}
          keyboardShouldPersistTaps="handled"
          nestedScrollEnabled
        >
          {resultados.map((item) => (
            <TouchableOpacity
              key={item.id.toString()}
              style={styles.dropdownItem}
              onPress={() => handleAdd(item)}
            >
              <View style={styles.dropdownRow}>
                <Text style={styles.dropdownName}>{item.nombre}</Text>
                <Text style={styles.dropdownPrice}>C$ {item.precio.toFixed(2)}</Text>
              </View>
              <Text style={styles.dropdownStock}>
                Stock disponible: {item.stock}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#555",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  searchSection: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#0288D1",
    borderRadius: 10,
    paddingHorizontal: 10,
  },
  searchIcon: {
    marginRight: 6,
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 15,
    color: "#000",
  },
  dropdown: {
    maxHeight: 180,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#B3E5FC",
    borderRadius: 10,
    marginTop: 4,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  dropdownItem: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  dropdownRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dropdownName: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#222",
    flex: 1,
  },
  dropdownPrice: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#0288D1",
  },
  dropdownStock: {
    fontSize: 12,
    color: "#888",
    marginTop: 2,
  },
});
