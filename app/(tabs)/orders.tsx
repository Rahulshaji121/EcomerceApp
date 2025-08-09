import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import HomeHeader from '@/components/ui/HomeHeader'

const orders = () => {
  const [qty, setQty] = useState(1);

  const increaseQty = () => setQty(qty + 1);
  const decreaseQty = () => {
    if (qty > 1) setQty(qty - 1);
  };

  return (
    <View >
      <HomeHeader />


      <View style={styles.imagebox}>
        <Image
        />
      </View>

      {/* Product Name */}
            {/* Product Name */}
      <Text style={styles.title}>Cucina French Frie</Text>
      <Text style={styles.pack}>1 Pack</Text>


      <View style={styles.priceRow}>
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

    </View>
  )
}

export default orders

const styles = StyleSheet.create({
  imagebox: {
    width: 355,
    height: 300,
    margin: 13,
    backgroundColor: "black",
    borderRadius: 15
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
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
    borderColor: '#ccc',
    borderRadius: 6,
    overflow: 'hidden',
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

})