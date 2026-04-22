import { Alert, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import InputFiled from "../../components/InputFiled";
import CustomButton from "../../components/CustomButton";
import { useState } from "react";
import { ClienteRepository } from "../../database/repositories/clienteRepository";
import { router } from "expo-router";

export default function CrearCliente() {
  const [nombre, setNombre] = useState("");
  const [direccion, setDireccion] = useState("");
  const [telefono, setTelefono] = useState("");
  const [saldoEnvases, setSaldoEnvases] = useState("");

  const validar = () => {
    if (!nombre.trim()) {
      Alert.alert("Error", "El nombre del cliente es obligatorio.");
      return false;
    }
    if (!direccion.trim()) {
      Alert.alert("Error", "La dirección del cliente es obligatoria.");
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
      const isUnique = await ClienteRepository.isNameUnique(nombre);
      if (!isUnique) {
        Alert.alert(
          "Error",
          "El nombre del cliente ya existe. Por favor, elige otro."
        );
        return;
      }
      await ClienteRepository.create(
        nombre,
        direccion,
        telefono,
        saldoEnvases.trim() ? Number(saldoEnvases) : 0
      );
      Alert.alert("Éxito", "Cliente creado exitosamente.");
    } catch (error) {
      Alert.alert("Error", "Hubo un error al crear el cliente.");
    }
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Nuevo Cliente</Text>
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

      <CustomButton title="GUARDAR CLIENTE" onPress={guardar} />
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
});
