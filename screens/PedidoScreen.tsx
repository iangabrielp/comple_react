// src/screens/PedidoScreen.tsx
import R, { JSX, useEffect, useState } from "react";
import { Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { ref, set } from "firebase/database";
import { db } from "../firebase/Config";

// Tipos
type MenuItem = {
  id: string;
  nombre: string;
  precio: { real: number };
  region?: string
};

type Orden = {
  id: string;
  mesa: string;
  fecha: string;
  platillos: { id: string; nombre: string; precio: number }[];
  total: number
};

const getItemId = (i: MenuItem) => String(i.id ?? i.nombre);

export default function PedidoScreen(): JSX.Element {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [selected, setSelected] = useState<MenuItem[]>([]);
  const [mesa, setMesa] = useState("");
  const [fecha, setFecha] = useState("");

  // Carga el menú desde la API
  useEffect(() => {
    fetch("https://jritsqmet.github.io/web-api/menu2.json")
      .then(r => r.json())
      .then(d => setMenu(d?.platillos ?? []))
      .catch(() => setMenu([]));
  }, []);

  // Agrega/Quita un platillo de la selección
  const agregarQuitar = (item: MenuItem) => {
    const id = getItemId(item);
    setSelected(prev => {
      const exists = prev.some(s => getItemId(s) === id);
      return exists ? prev.filter(s => getItemId(s) !== id) : [...prev, item];
    });
  };

  // Calcula el total
  const total = selected.reduce((sum, it) => sum + (it.precio?.real ?? 0), 0);

  // Guarda la orden en Firebase
  const guardarOrden = () => {
    const id = Date.now().toString();
    const order: Orden = {
      id,
      mesa,
      fecha,
      platillos: selected.map(p => ({
        id: getItemId(p),
        nombre: p.nombre ?? "",
        precio: p.precio?.real ?? 0,
      })),
      total,
    };
    set(ref(db, `ordenes/${id}`), order)
      
  };

  // Renderiza cada elemento del menú
  const renderItem = ({ item }: { item: MenuItem }) => {
    const isSelected = selected.some(s => getItemId(s) === getItemId(item));

    return (
      <TouchableOpacity onPress={() => agregarQuitar(item)} style={[S.item, isSelected && S.itemSelected]}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontWeight: "bold" }}>{item.nombre}</Text>
          <Text>{item.region}</Text>
        </View>
        <Text>${item.precio?.real ?? 0}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={S.container}>
      <Text style={S.title}>Registrar Pedido</Text>
      <TextInput placeholder="Mesa" style={S.input} value={mesa} onChangeText={setMesa} />
      <TextInput placeholder="Fecha" style={S.input} value={fecha} onChangeText={setFecha} />
      <Text style={{ marginTop: 10, marginBottom: 6, fontWeight: "bold" }}>Menú</Text>
      <FlatList data={menu} keyExtractor={getItemId} renderItem={renderItem} style={{ width: "100%" }} />
      <View style={{ marginTop: 12, width: "100%" }}>
        <Text style={{ marginBottom: 6 }}>Total: ${total}</Text>
        <Button title="TOTAL" onPress={guardarOrden} />
      </View>
    </View>
  );
}

// Estilos
const S = StyleSheet.create({
  container: { padding: 16, flex: 1, alignItems: "center", backgroundColor: "#fff" },
  title: { fontSize: 20, marginBottom: 12 },
  input: { backgroundColor: "white", width: "90%", height: 44, margin: 6, borderRadius: 8, fontSize: 16, paddingHorizontal: 12, borderWidth: 1, borderColor: "#ccc" },
  item: { padding: 10, borderBottomWidth: 1, borderColor: "#eee", width: "100%", flexDirection: "row", justifyContent: "space-between", alignItems: 'center' },
  itemSelected: { backgroundColor: "#e0f7fa" },
});