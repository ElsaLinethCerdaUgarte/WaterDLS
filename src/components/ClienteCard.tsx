import { MaterialIcons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Cliente {
  id: number;
  nombre: string;
  direccion: string;
  telefono: string;
  saldo_envases: number;
}

interface ClienteCardProps {
  cliente: Cliente;
  onDelete: (id: number) => void;
  onEdit: (id: number) => void;
}

export const ClienteCard = ({
  cliente,
  onDelete,
  onEdit,
}: ClienteCardProps) => {
  return (
    <View style={styles.card}>
      <View style={{ marginLeft: 10, flex: 1 }}>
        <Text style={styles.name}>{cliente.nombre}</Text>
        <Text> Dirección: {cliente.direccion}</Text>
        <Text> Teléfono: {cliente.telefono}</Text>
        <Text> Saldo envases: {cliente.saldo_envases}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => onEdit(cliente.id)}>
          <MaterialIcons name="edit" size={24} color="#0288D1" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(cliente.id)}>
          <MaterialIcons name="delete" size={24} color="#F38321" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#F4F7F9",
    padding: 16,
    marginBottom: 10,
    borderRadius: 10,
    elevation: 2,
    flexDirection: "row",
    justifyContent: "space-between",
    borderColor: "#B3E5FC",
    borderWidth: 2,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  actions: {
    flexDirection: "row",
    gap: 20,
  },
});
