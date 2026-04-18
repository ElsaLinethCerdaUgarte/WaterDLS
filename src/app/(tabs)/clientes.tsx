import { SafeAreaView } from "react-native-safe-area-context";
import { ClienteRepository } from "../../database/repositories/clienteRepository";
import {
  Alert,
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useCallback, useState } from "react";
import { ClienteCard } from "../../components/ClienteCard";
import { router, useFocusEffect } from "expo-router";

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

      <TextInput
        style={styles.searchInput}
        placeholder="Buscar por nombre o teléfono ..."
        value={busqueda}
        onChangeText={handleSearch}
      />

      <Button
        title="Nuevo Cliente"
        onPress={() => router.push("/clientes/crear")}
      />

      <FlatList
        data={clientes}
        keyExtractor={(item: Cliente) => item.id.toString()}
        renderItem={({ item }) => (
          <ClienteCard
            cliente={item}
            onDelete={eliminarCliente}
            onEdit={(id) => router.push(`/clientes/editar?id=${id}`)}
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
