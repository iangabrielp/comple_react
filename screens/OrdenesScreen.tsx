import R, { JSX, useEffect, useState } from "react";
import { FlatList, Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { ref, get } from "firebase/database";
import { db } from "../firebase/Config";
import DetalleScreen from "./DetalleScreen";

// Tipos, se pueden hacer más concisos
type Platillo = { 
  id: string; 
  nombre: string; 
  precio: number };

type Orden = { 
  id: string; 
  mesa?: string; 
  fecha?: string; 
  platillos?: Platillo[]; 
  total?: number };

export default function OrdenesScreen(): JSX.Element {
  const [ordenes, setOrdenes] = useState<Orden[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedOrden, setSelectedOrden] = useState<Orden | null>(null);

  // Carga las órdenes desde Firebase
useEffect(() => {
  get(ref(db, "ordenes"))
    .then(s => {
      const val = s.val() ?? {};
      const arr: Orden[] = Object.values(val);
      arr.sort((a, b) => Number(b.id) - Number(a.id));
      setOrdenes(arr);
    })
    
}, []);

  // Manejadores del Modal
  const openDetalle = (orden: Orden) => { setSelectedOrden(orden); setModalVisible(true); };
  const closeDetalle = () => { setModalVisible(false); setSelectedOrden(null); };

  // Renderiza cada fila de la lista
  const renderItem = ({ item }: { item: Orden }) => (
    <TouchableOpacity onPress={() => openDetalle(item)} style={S.row}>
      <View>
        <Text style={S.idText}>ID: {item.id}</Text>
        <Text>Fecha: {item.fecha ?? "N/A"}</Text>
      </View>
      <Text style={S.totalText}>${item.total ?? 0}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={S.container}>
      <FlatList
        data={ordenes}
        keyExtractor={o => o.id}
        renderItem={renderItem}
      />
      <Modal visible={modalVisible} animationType="slide" onRequestClose={closeDetalle} transparent>
        <View style={S.modalOverlay}>
          <View style={S.modalContent}>
            {selectedOrden && <DetalleScreen orden={selectedOrden} onClose={closeDetalle} />}
          </View>
        </View>
      </Modal>
    </View>
  );
}

// Estilos
const S = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: "#fff" },
  row: { padding: 12, marginBottom: 8, borderRadius: 8, borderWidth: 1, borderColor: "#eee", flexDirection: "row", justifyContent: "space-between", alignItems: 'center', backgroundColor: "#fafafa" },
  idText: { fontWeight: "bold", marginBottom: 4 },
  totalText: { fontWeight: "700" },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "center", alignItems: "center" },
  modalContent: { width: "92%", maxHeight: "85%", backgroundColor: "#fff", borderRadius: 8, overflow: "hidden" }
});