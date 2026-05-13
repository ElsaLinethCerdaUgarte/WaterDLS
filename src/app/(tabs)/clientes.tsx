import { SafeAreaView } from "react-native-safe-area-context";
import { ClienteRepository } from "../../database/repositories/clienteRepository";
import {
  Alert,
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useCallback, useState } from "react";
import { router, useFocusEffect } from "expo-router";
import { ManagementCard } from "../../components/ManagementCard";
import { MaterialIcons } from "@expo/vector-icons";

interface Cliente {
  id: number;
  nombre: string;
  direccion: string;
  telefono: string;
  saldo_envases: number;
}

export default function Clientes() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [busqueda, setBusqueda] = useState("");

  const eliminarCliente = async (id: number) => {
    Alert.alert(
      "Eliminar Cliente",
      "¿Estás seguro de que deseas eliminar este cliente?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: async () => {
            await ClienteRepository.delete(id);
            loadClientes();
          },
        },
      ]
    );
  };

  const loadClientes = async () => {
    const data = (await ClienteRepository.getAll()) as Cliente[];
    setClientes(data);
  };

  const handleSearch = async (text: string) => {
    setBusqueda(text);
    if (text.trim()) {
      const resultados = (await ClienteRepository.search(
        text.trim()
      )) as Cliente[];
      setClientes(resultados);
    } else {
      loadClientes();
    }
  };

  useFocusEffect(
    useCallback(() => {
      setBusqueda("");
      loadClientes();
    }, [])
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Clientes</Text>

      <View style={styles.searchSection}>
        <MaterialIcons
          name="search"
          size={24}
          color="#0288D1"
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar por nombre o teléfono ..."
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

      <View style={styles.newButtonWrapper}>
        <TouchableOpacity
          style={styles.roundedButton}
          onPress={() => router.push("/clientes/crear")}
        >
          <Text style={styles.mainButtonText}>NUEVO CLIENTE</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={clientes}
        keyExtractor={(item: Cliente) => item.id.toString()}
        renderItem={({ item }) => (
          <ManagementCard
            id={item.id}
            title={item.nombre}
            details={[
              { label: "Dirección", value: item.direccion },
              { label: "Teléfono", value: item.telefono },
              {
                label: "Saldo envases",
                value: item.saldo_envases,
                highlight: item.saldo_envases >= 10,
              },
            ]}
            onEdit={(id) => router.push(`/clientes/editar?id=${id}`)}
            onDelete={eliminarCliente}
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
    color: "#000",
  },
  newButtonWrapper: {
    marginVertical: 15,
  },
  roundedButton: {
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
