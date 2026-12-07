
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";

const categories = [
  "All",
  "Electronics",
  "Fashion",
  "Mobiles",
  "Shoes",
  "Home",
];

const products = [
  {
    id: "1",
    name: "Wireless Headphones",
    price: 1499,
    emoji: "🎧",
    category: "Electronics",
  },
  {
    id: "2",
    name: "Smart Watch",
    price: 2499,
    emoji: "⌚",
    category: "Electronics",
  },
  {
    id: "3",
    name: "Running Shoes",
    price: 1999,
    emoji: "👟",
    category: "Shoes",
  },
  {
    id: "4",
    name: "Travel Backpack",
    price: 999,
    emoji: "🎒",
    category: "Fashion",
  },
  {
    id: "5",
    name: "Smartphone",
    price: 14999,
    emoji: "📱",
    category: "Mobiles",
  },
  {
    id: "6",
    name: "Home Lamp",
    price: 799,
    emoji: "💡",
    category: "Home",
  },
];

export default function HomeScreen() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showCart, setShowCart] = useState(false);

  // Add product to cart
  const addToCart = (product) => {
    setCart((oldCart) => {
      const existing = oldCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return oldCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...oldCart, { ...product, quantity: 1 }];
    });
  };

  // Increase or decrease quantity
  const updateQuantity = (id, change) => {
    setCart((oldCart) =>
      oldCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Cart calculations
  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Product search and category filter
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Checkout placeholder
  const checkout = () => {
    if (cart.length === 0) {
      Alert.alert("Empty Cart", "Please add products first.");
      return;
    }

    Alert.alert(
      "Order Summary",
      `Total products: ${totalQuantity}\nTotal amount: ₹${totalPrice.toLocaleString("en-IN")}\n\nPayment and order placement will be connected in the next stage.`
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>ShopKart</Text>

        <TouchableOpacity
          style={styles.cartHeader}
          onPress={() => setShowCart(!showCart)}
        >
          <Text style={styles.cartHeaderText}>
            🛒 Cart ({totalQuantity})
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.subtitle}>
        Everything you need, in one place!
      </Text>

      {/* Shopping Banner */}
      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>
          Big Shopping Sale!
        </Text>
        <Text style={styles.bannerText}>
          Discover amazing products today.
        </Text>
      </View>

      {showCart ? (
        /* Shopping Cart */
        <View>
          <Text style={styles.heading}>
            Your Shopping Cart
          </Text>

          {cart.length === 0 ? (
            <Text style={styles.empty}>
              Your cart is empty. Start shopping!
            </Text>
          ) : (
            cart.map((item) => (
              <View key={item.id} style={styles.cartItem}>
                <Text style={styles.cartEmoji}>
                  {item.emoji}
                </Text>

                <View style={styles.cartDetails}>
                  <Text style={styles.productName}>
                    {item.name}
                  </Text>

                  <Text style={styles.productPrice}>
                    ₹{item.price.toLocaleString("en-IN")}
                  </Text>

                  <View style={styles.quantityRow}>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() =>
                        updateQuantity(item.id, -1)
                      }
                    >
                      <Text style={styles.quantityText}>−</Text>
                    </TouchableOpacity>

                    <Text style={styles.quantityText}>
                      {item.quantity}
                    </Text>

                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() =>
                        updateQuantity(item.id, 1)
                      }
                    >
                      <Text style={styles.quantityText}>+</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={() =>
                        setCart((oldCart) =>
                          oldCart.filter(
                            (product) => product.id !== item.id
                          )
                        )
                      }
                    >
                      <Text style={styles.removeText}>
                        Remove
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))
          )}

          <View style={styles.totalContainer}>
            <Text style={styles.totalLabel}>
              Total Amount
            </Text>
            <Text style={styles.totalPrice}>
              ₹{totalPrice.toLocaleString("en-IN")}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.checkoutButton}
            onPress={checkout}
          >
            <Text style={styles.buttonText}>
              Proceed to Checkout
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => setShowCart(false)}
          >
            <Text style={styles.secondaryButtonText}>
              Continue Shopping
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        /* Home Screen */
        <View>
          {/* Search */}
          <TextInput
            style={styles.search}
            placeholder="Search products..."
            value={search}
            onChangeText={setSearch}
          />

          {/* Categories */}
          <Text style={styles.heading}>
            Shop by Category
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoryScroll}
          >
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.category,
                  selectedCategory === category &&
                    styles.selectedCategory,
                ]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    selectedCategory === category &&
                      styles.selectedCategoryText,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Products */}
          <Text style={styles.heading}>
            Featured Products
          </Text>

          <View style={styles.productList}>
            {filteredProducts.map((product) => (
              <View
                key={product.id}
                style={styles.productCard}
              >
                <Text style={styles.productEmoji}>
                  {product.emoji}
                </Text>

                <Text style={styles.productName}>
                  {product.name}
                </Text>

                <Text style={styles.productPrice}>
                  ₹{product.price.toLocaleString("en-IN")}
                </Text>

                <TouchableOpacity
                  style={styles.addButton}
                  onPress={() => addToCart(product)}
                >
                  <Text style={styles.buttonText}>
                    Add to Cart
                  </Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>

          {filteredProducts.length === 0 && (
            <Text style={styles.empty}>
              No products found.
            </Text>
          )}
        </View>
      )}

      <Text style={styles.footer}>
        © 2026 ShopKart. All rights reserved.
      </Text>
    </ScrollView>
  );
}

// Application Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6fa",
  },

  content: {
    padding: 18,
    paddingBottom: 40,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 35,
  },

  logo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#2563eb",
  },

  cartHeader: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
  },

  cartHeaderText: {
    fontWeight: "bold",
  },

  subtitle: {
    color: "#666",
    marginTop: 5,
  },

  banner: {
    backgroundColor: "#2563eb",
    padding: 24,
    borderRadius: 14,
    marginTop: 22,
  },

  bannerTitle: {
    color: "#fff",
    fontSize: 23,
    fontWeight: "bold",
  },

  bannerText: {
    color: "#fff",
    marginTop: 8,
  },

  search: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 10,
    marginTop: 22,
  },

  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 12,
  },

  categoryScroll: {
    flexGrow: 0,
  },

  category: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginRight: 8,
  },

  selectedCategory: {
    backgroundColor: "#2563eb",
  },

  categoryText: {
    fontWeight: "600",
    color: "#333",
  },

  selectedCategoryText: {
    color: "#fff",
  },

  productList: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  productCard: {
    backgroundColor: "#fff",
    width: "48%",
    padding: 14,
    borderRadius: 12,
    marginBottom: 14,
  },

  productEmoji: {
    fontSize: 42,
    textAlign: "center",
    marginBottom: 8,
  },

  productName: {
    fontWeight: "bold",
    marginTop: 5,
    color: "#222",
  },

  productPrice: {
    color: "#2563eb",
    fontSize: 17,
    fontWeight: "bold",
    marginTop: 8,
  },

  addButton: {
    backgroundColor: "#2563eb",
    padding: 10,
    borderRadius: 8,
    marginTop: 12,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  cartItem: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
  },

  cartEmoji: {
    fontSize: 38,
  },

  cartDetails: {
    flex: 1,
    marginLeft: 15,
  },

  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 10,
  },

  quantityButton: {
    backgroundColor: "#e5e7eb",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 6,
  },

  quantityText: {
    fontSize: 16,
    fontWeight: "bold",
  },

  removeText: {
    color: "#dc2626",
    fontWeight: "bold",
  },

  totalContainer: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 12,
    marginTop: 20,
  },

  totalLabel: {
    color: "#666",
    fontSize: 15,
  },

  totalPrice: {
    color: "#2563eb",
    fontSize: 25,
    fontWeight: "bold",
    marginTop: 5,
  },

  checkoutButton: {
    backgroundColor: "#16a34a",
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },

  secondaryButton: {
    backgroundColor: "#e5e7eb",
    padding: 14,
    borderRadius: 10,
    marginTop: 10,
  },

  secondaryButtonText: {
    color: "#222",
    textAlign: "center",
    fontWeight: "bold",
  },

  empty: {
    color: "#666",
    textAlign: "center",
    marginTop: 25,
  },

  footer: {
    color: "#888",
    textAlign: "center",
    marginTop: 30,
  },
});
