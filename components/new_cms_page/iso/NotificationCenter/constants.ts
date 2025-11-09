export const PRESS_RELEASE_SCREEN_TYPE_LABEL_TO_VALUE: Record<string, string> = {
    '보도자료': 'PRESS_RELEASE',
    '행사': 'EVENT',
};

export const PRESS_RELEASE_SCREEN_TYPE_VALUE_TO_LABEL: Record<string, string> = Object.entries(
    PRESS_RELEASE_SCREEN_TYPE_LABEL_TO_VALUE
).reduce<Record<string, string>>((acc, [label, value]) => {
    acc[value] = label;
    return acc;
}, {});

export const PRESS_RELEASE_SCREEN_TYPE_LABELS = Object.keys(PRESS_RELEASE_SCREEN_TYPE_LABEL_TO_VALUE);

export const DEFAULT_PRESS_RELEASE_SCREEN_TYPE_LABEL = PRESS_RELEASE_SCREEN_TYPE_LABELS[0] || '보도자료';


