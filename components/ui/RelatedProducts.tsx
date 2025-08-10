import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ImageSourcePropType,
} from 'react-native';

interface Product {
  id: number;
  name: string;
  price: string;
  image: ImageSourcePropType; // local or remote
}

interface RelatedProductsProps {
  products: Product[];
  onSelect: (image: ImageSourcePropType) => void;
}

const RelatedProducts: React.FC<RelatedProductsProps> = ({ products, onSelect }) => {
  return (
    <View style={{ marginTop: 2  }}>
      <Text style={styles.sectionTitle}>Related Products</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 15 }}
      >
        {products.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.relatedCard}
            onPress={() => onSelect(item.image)}
          >
            <Image source={item.image} style={styles.relatedImage} />
            <Text style={styles.relatedName} numberOfLines={2}>
              {item.name}
            </Text>
            <Text style={styles.relatedPrice}>{item.price}</Text>
              {/* Selected Options Button */}
            <TouchableOpacity style={styles.selectedBtn}>
              <Text style={styles.selectedBtnText}>Selected Options</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </ScrollView>
      
    </View>
  );
};

export default RelatedProducts;

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginHorizontal: 15,
    marginBottom: 10,
  },
  relatedCard: {
    width: 120,
    marginRight: 12,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  relatedImage: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
    marginBottom: 6,
  },
  relatedName: {
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 4,
  },
  relatedPrice: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#000',
  },
    selectedBtn: {
    backgroundColor: '#3498db',
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderRadius: 5,
    marginTop: 4,
  },
  selectedBtnText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '600',
  },
});
