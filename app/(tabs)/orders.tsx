import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import HomeHeader from '@/components/ui/HomeHeader'
import { Picker } from '@react-native-picker/picker';
const orders = () => {
  const [qty, setQty] = useState(1);

  const increaseQty = () => setQty(qty + 1);
  const decreaseQty = () => {
    if (qty > 1) setQty(qty - 1);
  };
  const [unit, setUnit] = useState("Per Carton")
  return (
    <View >
      <HomeHeader />
      <View style={styles.imagebox}>
        <Image
        />
      </View>

      {/* Product Name */}
      <Text style={styles.title}>Cucina French Frie</Text>
      <Text style={styles.pack}>1 Pack</Text>

      <View style={styles.priceRow}>
        {/* Product price */}
        <View>
          <Text style={styles.price}>AED 115</Text>
          <Text style={styles.subText}>Pcs / Carton</Text>
        </View>
        {/* Quantity Selector */}
        <View style={styles.qtyContainer}>
          <TouchableOpacity style={styles.qtyButton} onPress={decreaseQty}>
            <Text style={styles.qtyBtnText}>-</Text>
          </TouchableOpacity>
          <Text >{qty}</Text>
          <TouchableOpacity style={styles.qtyButton} onPress={increaseQty}>
            <Text style={styles.qtyBtnText}>+</Text>
          </TouchableOpacity>
        </View>

      </View>
      {/* perCarton dropDown */}
      <View style={styles.dropdownBox}>

        <Picker selectedValue={unit} style={styles.dropdown} onValueChange={(itemValue) => setUnit(itemValue)}>
          <Picker.Item label="Per Carton" value="Per Carton" />
          <Picker.Item label="Per Piece" value="Per Piece" />
        </Picker>

      </View>

    </View>
  )
}

export default orders

const styles = StyleSheet.create({
  imagebox: {
    width: 378,
    height: 300,
    marginHorizontal:15,
    backgroundColor: " #FFFFFF",
    borderWidth: 1,
    borderRadius: 15,
    shadowOffset: { width: 5, height: 2 }, // offset
    shadowOpacity: 1.25,       // opacity
    shadowRadius: 1.84,        // blur

    elevation: 5,              // Android shadow

  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginTop:8,
    marginHorizontal: 15,
  },
  pack: {
    fontSize: 14,
    color: '#888',
    marginHorizontal: 15,
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 15,
    marginBottom: 10,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  subText: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },
  unit: {
    fontSize: 14,
    color: '#888',
  },
  qtyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#16caf3ff',
    borderRadius: 6,
    overflow: 'hidden',
    marginTop: 10
  },
  qtyButton: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: '#f0f0f0',
  },
  qtyBtnText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  dropdownBox: {
    marginTop: 8,
    marginHorizontal: 15,
    borderWidth: 1,
    borderColor: '#e0e6ee',
    borderRadius: 8,
    backgroundColor: '#fff',
    height: 34,               // exact box height you wanted
    paddingHorizontal: 10,    // space around text
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'flex-start',
  },
  dropdown: {
    borderColor: "white"
  }
})