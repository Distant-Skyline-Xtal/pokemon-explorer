import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { ActivityIndicator, StyleSheet, View } from "react-native";

type LoadingSpinnerProps = {
    size?: 'small' | 'large';
    color?: string;
};

export default function LoadingSpinner({
    size = 'large',
    color= colors.primary,
}: LoadingSpinnerProps) {

    return (
        <View style={styles.container}>
            <ActivityIndicator size={size} color={color} />
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
});
