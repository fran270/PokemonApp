import { Text, View } from "react-native";
import { useTheme } from "../hooks/useTheme";
import { layout, makeStyles } from "../utils/styles";

export default function HomeScreen() {
    const { theme } = useTheme();
    const s = makeStyles(theme);
    return (
        <View style={[s.screen, layout.center]}>
            <Text style={s.textPrimary}>Home Screen</Text>
        </View>
    );
}