import { Text, View } from "react-native";
import { useTheme } from "../hooks/useTheme";
import { makeStyles, layout } from "../utils/styles";

export default function SettingsScreen() {
    const { theme, isDark, toggleMode } = useTheme();
    const s = makeStyles(theme);
    return (
        <View style={[s.screen, layout.center]}>
            <Text style={s.textPrimary}>Settings Screen</Text>
            <Text style={[s.textSecondary, { marginTop: 8 }]}>
                Tema: {isDark ? 'Oscuro' : 'Claro'}
            </Text>
        </View>
    );
}