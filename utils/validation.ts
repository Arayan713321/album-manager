export const validateAlbumTitle = (title: string): string | null => {
    if (!title || title.trim().length === 0) {
        return "Album title is required";
    }

    // Allow only alphanumeric and special characters: - ' & # ( )
    const validPattern = /^[a-zA-Z0-9\s\-'&#()]+$/;

    if (!validPattern.test(title)) {
        return "Album title can only contain letters, numbers, and these special characters: - ' & # ( )";
    }

    if (title.trim().length < 2) {
        return "Album title must be at least 2 characters long";
    }

    return null;
};

export const validateYear = (year: number | string): string | null => {
    const yearNum = typeof year === 'string' ? parseInt(year, 10) : year;

    if (isNaN(yearNum)) {
        return "Please select a valid year";
    }

    if (yearNum < 1990 || yearNum > 2030) {
        return "Year must be between 1990 and 2030";
    }

    return null;
};

export const validateSingers = (singers: string[]): string | null => {
    if (!singers || singers.length === 0) {
        return "Please add at least one singer";
    }

    return null;
};
