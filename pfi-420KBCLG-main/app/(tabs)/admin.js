import { useState } from "react";
import { View, TextInput, Pressable, Text, StyleSheet, Alert } from "react-native";
import { useSQLiteContext } from "expo-sqlite";
import { useDb } from "../../context/DbContext";
import { useAuth } from '../../context/AuthContext';

export default function admin() {
  const db = useSQLiteContext();
  const { markChanged } = useDb();

  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [nameEn, setNameEn] = useState("");
  const [descEn, setDescEn] = useState("");

  const { getI18n } = useAuth();
  const i18n = getI18n({
    en: {
      name: "Name",
      description: "Description",
      price: "Price",
      image: "Image",
      add: "Add",
      success: "Success",
      productAdded: "Product added.",
      error: "Error",
      missingFields: "Name, description and price are required.",
      nameEn: "Name (English)",
      descriptionEn: "Description (English)",
    },
    fr: {
      name: "Nom",
      description: "Description",
      price: "Prix",
      image: "Image",
      add: "Ajouter",
      success: "Succès",
      productAdded: "Produit ajouté.",
      error: "Erreur",
      missingFields: "Nom, description et prix obligatoires.",
      nameEn: "Nom (Anglais)",
      descriptionEn: "Description (Anglais)",
    }
  });

  const onAdd = async () => {
    if (!name.trim() || !desc.trim() || !price.trim() || !nameEn.trim() || !descEn.trim()) {
      Alert.alert("Erreur", "Nom, description et prix obligatoires.");
      return;
    }

    try {
      await db.runAsync(
      "INSERT INTO Produit (nom, nom_en, description, description_en, prix, image) VALUES (?, ?, ?, ?, ?, ?)", name, nameEn, desc, descEn, price, image
      );

      markChanged();

      setName("");
      setDesc("");
      setPrice("");
      setImage("");
      setNameEn("");
      setDescEn("");

      Alert.alert(i18n.t("success"), i18n.t("productAdded"));
    } catch (e) {
      Alert.alert(i18n.t("error"), i18n.t("missingFields"));
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder={i18n.t("name")}
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder={i18n.t("description")}
        value={desc}
        onChangeText={setDesc}
        style={styles.input}
      />

      <TextInput
        placeholder={i18n.t("nameEn")}
        value={nameEn}
        onChangeText={setNameEn}
        style={styles.input}
      />

      <TextInput
        placeholder={i18n.t("descriptionEn")}
        value={descEn}
        onChangeText={setDescEn}
        style={styles.input}
      />

      <TextInput
        placeholder={i18n.t("price")}
        value={price}
        onChangeText={setPrice}
        style={styles.input}
        keyboardType="numeric"
      />

      <TextInput
        placeholder={i18n.t("image")}
        value={image}
        onChangeText={setImage}
        style={styles.input}
      />

      <Pressable
        style={styles.button}
        onPress={onAdd}
      >
        <Text style={styles.buttonText}>{i18n.t("add")}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 10 },
  input: {
    backgroundColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
  },
  button: {
    backgroundColor: "green",
    padding: 10,
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },
});
