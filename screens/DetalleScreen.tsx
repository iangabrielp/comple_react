import React, { JSX } from "react";
import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from "react-native";

type Platillo = { id: string; nombre: string; precio: number };
type Orden = { platillos?: Platillo[] };

export default function DetalleScreen({orden, onClose,}: {orden: Orden;onClose: () => void;}): JSX.Element {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onClose} style={styles.closeButton}>
        <Text style={styles.closeText}>✕</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Platillos</Text>
      <ScrollView>
        {(orden.platillos ?? []).map((p) => (
          <View key={p.id} style={styles.item}>
            <Text>{p.nombre}</Text>
            <Text>${p.precio}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12, backgroundColor: "#fff" },
  closeButton: {
    alignSelf: "flex-end",
    backgroundColor: "#eee",
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginBottom: 8,
  },
  closeText: { fontSize: 14, fontWeight: "bold" },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 10, textAlign: "center" },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
});
