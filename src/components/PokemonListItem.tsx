import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import PokemonTypeBadge from "./PokemonTypeBadge";
import { Pokemon } from "../types/pokemon";
import { tipoColor } from "../constants/tipoColor";
import { useNavigation } from "@react-navigation/native";
import { PokedexScreenProps } from "../types/navigation";
import { DETALLE } from "../constants/navigation";

export type PokemonListItemProps = {
  pokemon: Pokemon;
};

export default function PokemonListItem({ pokemon }: PokemonListItemProps) {
  const { nombre, icon, tipos, indice } = pokemon;
  const primaryColor = tipoColor[tipos[0]];
  const navigation = useNavigation<PokedexScreenProps["navigation"]>();

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate(DETALLE, { pokemon })}
    >
      <View
        style={styles.card}
        onTouchEnd={() => navigation.navigate(DETALLE, { pokemon })}
      >
        <View style={[styles.colorStripe, { backgroundColor: primaryColor }]} />
        <Image source={{ uri: icon }} style={styles.image} />
        <View style={styles.info}>
          <Text style={styles.index}>#{String(indice).padStart(3, "0")}</Text>
          <Text style={styles.name}>{nombre}</Text>
          <View style={styles.badges}>
            {tipos.map((tipo) => (
              <PokemonTypeBadge key={tipo} tipo={tipo} />
            ))}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 12,
    marginVertical: 5,
    borderRadius: 14,
    backgroundColor: "#fff",
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  colorStripe: {
    width: 6,
    alignSelf: "stretch",
  },
  image: {
    width: 72,
    height: 72,
    margin: 8,
  },
  info: {
    flex: 1,
    paddingVertical: 10,
    paddingRight: 12,
  },
  index: {
    fontSize: 11,
    color: "#aaa",
    fontWeight: "500",
  },
  name: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1a1a2e",
    marginTop: 1,
    textTransform: "capitalize",
  },
  badges: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 4,
    marginTop: 6,
  },
});
