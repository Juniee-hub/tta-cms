export const PARTICIPATION_EXPENSE_STATUS_LABELS: Record<string, string> = {
    '01': '미승인',
    '02': '승인',
    '03': '반려',
};

export const getParticipationExpenseStatusLabel = (status?: string | null) => {
    if (!status) {
        return '-';
    }

    return PARTICIPATION_EXPENSE_STATUS_LABELS[status] ?? status;
};

