import { Image, ImageSourcePropType, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useRef, useState } from 'react'
import HomeHeader from '@/components/ui/HomeHeader'
import { Picker } from '@react-native-picker/picker';
import Entypo from '@expo/vector-icons/Entypo';
import RelatedProducts from '@/components/ui/RelatedProducts';
const orders = () => {
  const [qty, setQty] = useState(1);

  const increaseQty = () => setQty(qty + 1);
  const decreaseQty = () => {
    if (qty > 1) setQty(qty - 1);
  };
  const [unit, setUnit] = useState("Per Carton")

  const relatedProducts = [
    {
      id: 1,
      name: 'Sample Product 1',
      price: 'AED 115',
      image: require('../../assets/images/download.jpg'),
    },
    {
      id: 2,
      name: 'Sample Product 2',
      price: 'AED 120',
      image: require('../../assets/images/p2.jpg'),
    },
    {
      id: 3,
      name: 'Sample Product 3',
      price: 'AED 130',
      image: require('../../assets/images/p3.jpg'),
    },
  ];

  const [mainImage, setMainImage] = useState(relatedProducts[0].image);



  return (
    <SafeAreaView>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
        horizontal={false}
      >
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
          {/* chat with us */}
          <TouchableOpacity style={styles.contact}>
            <Image
              source={require('../../assets/images/whatsapp.png')}
              style={{ width: 34, height: 34, marginRight: 10 }}
            />
            <Text style={{ flex: 1, fontSize: 16, fontWeight: '500' }}>
              Chat with us
            </Text>
            <Entypo name="chevron-right" size={24} color="black" />
          </TouchableOpacity>
          {/* product Details */}
          <TouchableOpacity style={styles.contact} >
            <Entypo name="info-with-circle" size={28} color="#3498db" style={{ marginRight: 10 }} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 16, fontWeight: '500' }}>Product Details</Text>
              <Text style={{ fontSize: 12, color: '#888' }}>View ingredients, size, and storage info</Text>
            </View>
            <Entypo name="chevron-right" size={24} color="black" />
          </TouchableOpacity>
          {/* Know your product  */}
          <TouchableOpacity style={styles.contact} >
            <Entypo name="info-with-circle" size={28} color="#3498db" style={{ marginRight: 10 }} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 16, fontWeight: '500' }}>Know your Product</Text>
              <Text style={{ fontSize: 12, color: '#888' }}>Description</Text>
            </View>
            <Entypo name="chevron-right" size={24} color="black" />
          </TouchableOpacity>

          {/* Main image display */}

          <View style={styles.relatedBox}>
            <RelatedProducts products={relatedProducts} onSelect={function (image: ImageSourcePropType): void {
              throw new Error('Function not implemented.');
            }} />
          </View>

          <View style={styles.adCrt}>
            <Text style={styles.price2}>AED 115</Text>
            <TouchableOpacity style={styles.selectedBtn}>
              <Text > Add To Cart</Text>
            </TouchableOpacity>
          </View>

        </View>
      </ScrollView >
    </SafeAreaView>
  )
}

export default orders

const styles = StyleSheet.create({
  imagebox: {
    width: 354,
    height: 300,
    marginHorizontal: 15,
    backgroundColor: '#e8f5f2ff', // light green like your screenshot
    borderRadius: 8,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,// Android shadow

  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 8,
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
  },
  contact: {
    marginTop: 8,
    marginHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F8F5', // light green like your screenshot
    borderRadius: 8,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },


  relatedBox: {
    marginTop: 8,
    marginHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F8F5', // light green like your screenshot
    borderRadius: 8,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,

  },
  adCrt: {
    marginTop: 8,
    marginHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F8F5',
    borderRadius: 8,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  price2: {

    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  selectedBtn: {
    backgroundColor: '#3498db',
    flex: 1, 
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10, // small gap from the price

  },
  selectedBtnText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',

  },
})