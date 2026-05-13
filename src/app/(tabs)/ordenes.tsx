import React, { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ClienteSearch, { Cliente } from "../../components/ClienteSearch";
import ProductoSearch, { Producto } from "../../components/ProductoSearch";
import OrdenCart, { ItemOrden } from "../../components/OrdenCart";
import OrdenResumen from "../../components/OrdenResumen";
import { OrdenRepository } from "../../database/repositories/ordenRepository";
import { DetalleOrdenRepository } from "../../database/repositories/detalleOrdenRepository";
import { ClienteRepository } from "../../database/repositories/clienteRepository";

export default function Ordenes() {
  const [clienteSeleccionado, setClienteSeleccionado] =
    useState<Cliente | null>(null);
  const [items, setItems] = useState<ItemOrden[]>([]);
  const [envasesEntregados, setEnvasesEntregados] = useState(0);
  const [envasesRecibidos, setEnvasesRecibidos] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  // ── Calcular total ──────────────────────────────────────────────────────────
  const total = items.reduce(
    (sum, item) => sum + item.producto.precio * item.cantidad,
    0
  );

  // ── Agregar producto al carrito ────────────────────────────────────────────
  const handleAddProducto = (producto: Producto) => {
    setItems((prev) => {
      const existente = prev.find((i) => i.producto.id === producto.id);
      if (existente) {
        return prev.map((i) =>
          i.producto.id === producto.id ? { ...i, cantidad: i.cantidad + 1 } : i
        );
      }
      return [...prev, { producto, cantidad: 1 }];
    });
  };

  // ── Actualizar cantidad ────────────────────────────────────────────────────
  const handleUpdateQuantity = (productoId: number, cantidad: number) => {
    if (cantidad <= 0) {
      handleRemoveItem(productoId);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.producto.id === productoId ? { ...i, cantidad } : i))
    );
  };

  // ── Eliminar ítem ──────────────────────────────────────────────────────────
  const handleRemoveItem = (productoId: number) => {
    setItems((prev) => prev.filter((i) => i.producto.id !== productoId));
  };

  // ── Limpiar todo el formulario ─────────────────────────────────────────────
  const resetForm = () => {
    setClienteSeleccionado(null);
    setItems([]);
    setEnvasesEntregados(0);
    setEnvasesRecibidos(0);
  };

  // ── Confirmar orden ────────────────────────────────────────────────────────
  const handleConfirmar = async () => {
    if (items.length === 0) return;

    setIsLoading(true);
    try {
      // 1. Crear la orden
      const resultado = await OrdenRepository.create(
        clienteSeleccionado?.id ?? null,
        total,
        envasesEntregados,
        envasesRecibidos,
        "Completada" // They still requested that by default it goes to Completada
      );

      const ordenId = resultado.lastInsertRowId;

      // 2. Insertar cada detalle
      for (const item of items) {
        await DetalleOrdenRepository.create(
          ordenId,
          item.producto.id,
          item.cantidad,
          item.producto.precio
        );
      }

      // 3. Actualizar saldo de envases del cliente si hay uno seleccionado
      if (clienteSeleccionado) {
        const nuevoSaldo =
          clienteSeleccionado.saldo_envases +
          envasesEntregados -
          envasesRecibidos;
        await ClienteRepository.update(
          clienteSeleccionado.id,
          clienteSeleccionado.nombre,
          clienteSeleccionado.direccion,
          clienteSeleccionado.telefono,
          nuevoSaldo
        );
      }

      Alert.alert(
        "✅ Orden confirmada",
        `Orden #${ordenId} guardada correctamente.`
      );
      resetForm();
    } catch (error: any) {
      Alert.alert("Error", "No se pudo guardar la orden: " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {/* Encabezado */}
        <Text style={styles.screenTitle}>Órdenes</Text>
        <Text style={styles.screenSubtitle}>Nueva orden de entrega</Text>

        {/* Selector de cliente */}
        <ClienteSearch
          clienteSeleccionado={clienteSeleccionado}
          onSelect={setClienteSeleccionado}
          onClear={() => setClienteSeleccionado(null)}
        />

        {/* Buscador de productos */}
        <ProductoSearch onAdd={handleAddProducto} />

        {/* Carrito de ítems */}
        <OrdenCart
          items={items}
          total={total}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
        />

        {/* Envases + botón confirmar */}
        <OrdenResumen
          total={total}
          itemsCount={items.length}
          envasesEntregados={envasesEntregados}
          envasesRecibidos={envasesRecibidos}
          onChangeEnvasesEntregados={setEnvasesEntregados}
          onChangeEnvasesRecibidos={setEnvasesRecibidos}
          onConfirmar={handleConfirmar}
          isLoading={isLoading}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#E1F5FE",
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 14,
    paddingBottom: 30,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#01579B",
    marginBottom: 2,
  },
  screenSubtitle: {
    fontSize: 13,
    color: "#666",
    marginBottom: 16,
  },
});
