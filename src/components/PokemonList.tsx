import { FlatList } from "react-native";
import PokemonListItem from "./PokemonListItem";
import usePokemons from "../hooks/usePokemons";

export default function PokemonList() {
    const [pokemons] = usePokemons();
    return (
        <FlatList
            data={pokemons}
            renderItem={({ item }) => <PokemonListItem pokemon={item} />}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={{ paddingVertical: 8 }}
        />
    );
}