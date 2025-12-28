import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useDispatch } from "react-redux";
import { FormInput } from "../../components/ui/FormInput";
import { SingerAutoSuggest } from "../../components/ui/SingerAutoSuggest";
import { YearPicker } from "../../components/ui/YearPicker";
import { borderRadius, musicTheme, spacing, typography } from "../../constants/musicTheme";
import { addAlbum } from "../../redux/albumSlice";
import {
    validateAlbumTitle,
    validateSingers,
    validateYear,
} from "../../utils/validation";

export default function CreateAlbum() {
    const dispatch = useDispatch();
    const router = useRouter();

    const [title, setTitle] = useState("");
    const [year, setYear] = useState<number | null>(null);
    const [singers, setSingers] = useState<string[]>([]);

    const [titleError, setTitleError] = useState<string | null>(null);
    const [yearError, setYearError] = useState<string | null>(null);
    const [singersError, setSingersError] = useState<string | null>(null);

    const handleTitleChange = (text: string) => {
        setTitle(text);
        if (titleError) setTitleError(null);
    };

    const handleYearChange = (selectedYear: number) => {
        setYear(selectedYear);
        if (yearError) setYearError(null);
    };

    const handleSingersChange = (selectedSingers: string[]) => {
        setSingers(selectedSingers);
        if (singersError) setSingersError(null);
    };

    const handleSave = () => {
        // Validate all fields
        const titleValidation = validateAlbumTitle(title);
        const yearValidation = year ? validateYear(year) : "Please select a year";
        const singersValidation = validateSingers(singers);

        setTitleError(titleValidation);
        setYearError(yearValidation);
        setSingersError(singersValidation);

        // If any validation fails, don't submit
        if (titleValidation || yearValidation || singersValidation) {
            return;
        }

        // Add album to Redux
        dispatch(
            addAlbum({
                id: Date.now().toString(),
                title: title.trim(),
                year: year!,
                singers: singers,
            })
        );

        // Navigate back to home screen
        router.back();
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Text style={styles.backText}>← Back</Text>
                </TouchableOpacity>
                <Text style={styles.heading}>Create New Album</Text>
            </View>

            <FormInput
                label="Album Title"
                value={title}
                onChangeText={handleTitleChange}
                placeholder="Enter album title"
                error={titleError}
            />

            <YearPicker
                label="Publishing Year"
                selectedYear={year}
                onYearChange={handleYearChange}
                error={yearError}
            />

            <SingerAutoSuggest
                label="Singers"
                selectedSingers={singers}
                onSingersChange={handleSingersChange}
                error={singersError}
            />

            <TouchableOpacity style={styles.button} onPress={handleSave}>
                <Text style={styles.buttonText}>Save Album</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: spacing.xl,
        paddingBottom: 40,
        backgroundColor: musicTheme.background,
    },
    header: {
        marginBottom: spacing.xxl,
    },
    backButton: {
        marginBottom: spacing.md,
    },
    backText: {
        fontSize: typography.sizes.md,
        color: musicTheme.primary,
        fontWeight: typography.weights.medium,
    },
    heading: {
        fontSize: typography.sizes.xxl,
        fontWeight: typography.weights.bold,
        color: musicTheme.textPrimary,
    },
    button: {
        backgroundColor: musicTheme.primary,
        padding: spacing.lg,
        borderRadius: borderRadius.md,
        alignItems: "center",
        marginTop: spacing.xxl,
    },
    buttonText: {
        color: musicTheme.textPrimary,
        fontSize: typography.sizes.md,
        fontWeight: typography.weights.bold,
    },
});
