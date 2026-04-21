import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import InputFiled from "../../components/InputFiled";
import { useEffect, useState } from "react";
import { ClienteRepository } from "../../database/repositories/clienteRepository";
import { router, useLocalSearchParams } from "expo-router";

interface Cliente {
  id: number;
  nombre: string;
  direccion: string;
  telefono: string;
  saldo_envases: number;
}

export default function EditarCliente() {
  const { id } = useLocalSearchParams();
  const [nombre, setNombre] = useState("");
  const [direccion, setDireccion] = useState("");
  const [telefono, setTelefono] = useState("");
  const [saldoEnvases, setSaldoEnvases] = useState("");

  const validar = () => {
    if (!nombre.trim()) {
      Alert.alert("Error", "El nombre del cliente es obligatorio.");
      return false;
    }
    if (!telefono.trim()) {
      Alert.alert("Error", "El teléfono del cliente es obligatorio.");
      return false;
    }
    if (
      saldoEnvases.trim() &&
      (isNaN(Number(saldoEnvases)) || Number(saldoEnvases) < 0)
    ) {
      Alert.alert(
        "Error",
        "El saldo de envases debe ser un número mayor o igual a 0."
      );
      return false;
    }
    return true;
  };

  const guardar = async () => {
    if (!validar()) return;
    try {
      const isUnique = await ClienteRepository.isNameUnique(nombre, Number(id));
      if (!isUnique) {
        Alert.alert(
          "Error",
          "El nombre del cliente ya existe. Por favor, elige otro."
        );
        return;
      }
      await ClienteRepository.update(
        Number(id),
        nombre,
        direccion,
        telefono,
        saldoEnvases.trim() ? Number(saldoEnvases) : 0
      );
      Alert.alert("Éxito", "Cliente actualizado exitosamente.");
    } catch (error) {
      Alert.alert("Error", "Hubo un error al actualizar el cliente.");
    }
    router.back();
  };

  useEffect(() => {
    const loadCliente = async () => {
      if (id) {
        const cliente = (await ClienteRepository.getById(
          Number(id)
        )) as Cliente;

        if (cliente) {
          setNombre(cliente.nombre);
          setDireccion(cliente.direccion || "");
          setTelefono(cliente.telefono || "");
          setSaldoEnvases(cliente.saldo_envases?.toString() || "0");
        }
      }
    };
    loadCliente();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Editar Cliente</Text>
      <InputFiled
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
      />
      <InputFiled
        placeholder="Dirección"
        value={direccion}
        onChangeText={setDireccion}
      />
      <InputFiled
        placeholder="Teléfono"
        value={telefono}
        onChangeText={setTelefono}
      />
      <InputFiled
        placeholder="Saldo de Envases"
        value={saldoEnvases}
        onChangeText={setSaldoEnvases}
      />

      <View style={styles.buttonWrapper}>
        <TouchableOpacity
          style={styles.roundedButton}
          onPress={guardar}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>ACTUALIZAR CLIENTE</Text>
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
