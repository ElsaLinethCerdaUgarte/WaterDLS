import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from "react-native";

export interface DetailItem {
  label: string;
  value: string | number;
  highlight?: boolean;
}

export interface ManagementCardProps extends TouchableOpacityProps {
  id?: any;
  title: string;
  details: DetailItem[];
  onEdit?: (id: any) => void;
  onDelete?: (id: any) => void;
}

export const ManagementCard: React.FC<ManagementCardProps> = ({
  id,
  title,
  details,
  onEdit,
  onDelete,
  style,
  ...rest
}) => {
  return (
    <TouchableOpacity
      style={[styles.card, style]}
      activeOpacity={0.8}
      {...rest}
    >
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <View style={styles.actionsContainer}>
          {onEdit && (
            <TouchableOpacity
              onPress={() => onEdit(id)}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <MaterialIcons name="edit" size={24} color="#0288D1" />
            </TouchableOpacity>
          )}
          {onDelete && (
            <TouchableOpacity
              onPress={() => onDelete(id)}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <MaterialIcons name="delete" size={24} color="#F38321" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View style={styles.detailsContainer}>
        {details.map((item, index) => (
          <View key={index} style={styles.detailRow}>
            <Text style={styles.label}>{item.label}:</Text>
            <Text
              style={[
                styles.value,
                item.highlight && { color: "#F38321", fontWeight: "bold" },
              ]}
            >
              {item.value}
            </Text>
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "#B3E5FC",
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  title: {
    color: "#000000",
    fontSize: 18,
    fontWeight: "bold",
    flex: 1,
  },
  actionsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    marginLeft: 12,
  },
  detailsContainer: {
    alignItems: "flex-start",
    gap: 6,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  label: {
    color: "#666666",
    fontSize: 15,
    marginRight: 6,
  },
  value: {
    color: "#333333",
    fontSize: 15,
  },
});
