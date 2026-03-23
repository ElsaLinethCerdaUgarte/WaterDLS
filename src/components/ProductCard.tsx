import { MaterialIcons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Product {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
}

interface ProductCardProps {
  product: Product;
  onDelete: (id: number) => void;
  onEdit: (id: number) => void;
}

export const ProductCard = ({
  product,
  onDelete,
  onEdit,
}: ProductCardProps) => {
  return (
    <View style={styles.card}>
      <View style={{ marginLeft: 10 }}>
        <Text style={styles.name}>{product.nombre}</Text>
        <Text> precio: {product.precio}</Text>
        <Text> stock: {product.stock}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => onEdit(product.id)}>
          <MaterialIcons name="edit" size={24} color="#0288D1" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(product.id)}>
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
