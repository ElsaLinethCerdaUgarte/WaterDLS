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
import { ClienteRepository } from "../database/repositories/clienteRepository";

export interface Cliente {
  id: number;
  nombre: string;
  direccion: string;
  telefono: string;
  saldo_envases: number;
}

interface ClienteSearchProps {
  clienteSeleccionado: Cliente | null;
  onSelect: (cliente: Cliente) => void;
  onClear: () => void;
}

export default function ClienteSearch({
  clienteSeleccionado,
  onSelect,
  onClear,
}: ClienteSearchProps) {
  const [query, setQuery] = useState("");
  const [resultados, setResultados] = useState<Cliente[]>([]);

  const handleSearch = async (text: string) => {
    setQuery(text);
    if (text.trim()) {
      const matches = await ClienteRepository.search(text.trim());
      setResultados(matches as Cliente[]);
    } else {
      setResultados([]);
    }
  };

  const handleSelect = (cliente: Cliente) => {
    onSelect(cliente);
    setQuery("");
    setResultados([]);
  };

  const handleClear = () => {
    onClear();
    setQuery("");
    setResultados([]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Cliente</Text>

      {clienteSeleccionado ? (
        <View style={styles.selectedCard}>
          <View style={styles.selectedInfo}>
            <MaterialIcons name="person" size={20} color="#0288D1" />
            <Text style={styles.selectedName}>{clienteSeleccionado.nombre}</Text>
            <Text style={styles.selectedBadge}>
              🫙 Envases: {clienteSeleccionado.saldo_envases}
            </Text>
          </View>
          <TouchableOpacity onPress={handleClear} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <MaterialIcons name="close" size={22} color="#F38321" />
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.searchSection}>
          <MaterialIcons name="search" size={20} color="#0288D1" style={styles.searchIcon} />
          <TextInput
            style={styles.input}
            placeholder="Buscar cliente por nombre o teléfono..."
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
      )}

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
              onPress={() => handleSelect(item)}
            >
              <Text style={styles.dropdownName}>{item.nombre}</Text>
              <Text style={styles.dropdownSub}>
                {item.telefono} · Envases: {item.saldo_envases}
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
  selectedCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#E1F5FE",
    borderWidth: 2,
    borderColor: "#0288D1",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  selectedInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flex: 1,
  },
  selectedName: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#01579B",
  },
  selectedBadge: {
    fontSize: 13,
    color: "#F38321",
    fontWeight: "600",
  },
  dropdown: {
    maxHeight: 160,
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
  dropdownName: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#222",
  },
  dropdownSub: {
    fontSize: 13,
    color: "#666",
    marginTop: 2,
  },
});
