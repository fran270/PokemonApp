import { View } from "react-native";
import { useTheme } from "../hooks/useTheme";
import { makeStyles } from "../utils/styles";
import PokemonList from "../components/PokemonList";

export default function PokedexScreen() {
    const { theme } = useTheme();
    const s = makeStyles(theme);
    return (
        <View style={s.screen}>
            <PokemonList />
        </View>
    );
}