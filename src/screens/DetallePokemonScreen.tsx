import { Text, View } from "react-native";
import { DetallePokemonScreenProps } from "../types/navigation";
import { useTheme } from "../hooks/useTheme";
import { makeStyles, layout } from "../utils/styles";
import { StyleSheet } from "react-native";
import { Image } from "react-native";

export default function DetallePokemonScreen({
  route,
}: DetallePokemonScreenProps) {
  const { pokemon } = route.params;
  const { indice } = pokemon;
  const { theme } = useTheme();
  const s = makeStyles(theme);
  return (
    <View style={[s.screen, layout.center]}>
      <View style={estilos.container}>
        <Image source={{ uri: pokemon.icon }} style={estilos.imagen} />
        <Text style={estilos.nombre}>
          {indice}.{pokemon.nombre}
        </Text>
        <View style = {estilos.containerDetalles}>
          <Text>
            <Text style={estilos.label}>Altura: </Text>
            <Text style={estilos.valor}>{pokemon.altura}</Text>
          </Text>
          <Text>
            <Text style={estilos.label}>Peso: </Text>
            <Text style={estilos.valor}>{pokemon.peso}</Text>
          </Text>
          <Text>
            <Text style={estilos.label}>Tipo: </Text>
            <Text style={estilos.valor}>{pokemon.tipos}</Text>
          </Text>
        </View>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "beige",
    borderRadius: 20,
    marginTop: 100,
    marginBottom: 100,
    width: 500,
  },

  containerDetalles: {
    marginTop: 50,
    backgroundColor: 'white',
    padding: 10,
  },

  nombre: {
    fontFamily: "Arial",
    fontWeight: "bold",
    fontSize: 30,
    textTransform: "uppercase",
    textDecorationLine: "underline",
  },

  label: {
    fontFamily: "Arial",
    fontWeight: "bold",
    fontSize: 20,
    textTransform: "uppercase",
  },

  valor: {
    fontSize: 20,
  },

  peso: {
    fontFamily: "Arial",
    fontWeight: "bold",
    fontSize: 20,
    textTransform: "uppercase",
  },

  tipo: {
    fontFamily: "Arial",
    fontWeight: "bold",
    fontSize: 20,
    textTransform: "uppercase",
  },

  tabla: {
    borderColor: "black",
    borderWidth: 1,
    borderStyle: "dotted",
    padding: 50,
  },

  imagen: {
    width: 300,
    height: 200,
  },
});
