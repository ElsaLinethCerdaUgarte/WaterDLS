import { StyleSheet, Text, TextInput, View } from "react-native";
import React from "react";

interface InputFieldProps {
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder: string;
}

export default function InputFiled({
  value,
  onChangeText,
  placeholder,
}: InputFieldProps) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  input: {
    borderWidth: 2,
    borderColor: "#0288D1",
    padding: 12,
    borderRadius: 10,
  },
});
