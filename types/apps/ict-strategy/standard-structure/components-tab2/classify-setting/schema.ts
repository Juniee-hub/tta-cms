import { z } from "zod";

export const ClassificationLevelsResponseSchema = z.object({
    modelId: z.number()
        .min(1, "Model ID가 유효하지 않습니다.")
        .max(9223372036854775807, "Model ID가 너무 큽니다."),

    levelId: z.number()
        .min(1, "레벨 ID가 유효하지 않습니다.")
        .max(9223372036854775807, "레벨 ID 값이 너무 큽니다."),

    name: z.string()
        .min(1, "이름을 입력해주세요.")
        .max(200, "이름은 200자 이내여야 합니다."),

        lv: z.number()
        .min(0, "레벨 값이 유효하지 않습니다.")
        .max(10, "레벨 값이 너무 큽니다."),

    upLevelId: z.number()
        .nullable()
        .refine((val) => val === null || val > 0, {
            message: "상위 레벨 ID가 유효하지 않습니다.",
        }),

    displayOrder: z.number()
        .min(0, "정렬 순서를 입력해주세요.")
        .max(9223372036854775807, "정렬 순서 값이 너무 큽니다."),

    isClassification: z.enum(["Y", "N"], {
        errorMap: () => ({ message: "분류 여부를 선택해주세요." }),
    }),
});

export const UpdateClassificationLevelsResponseSchema = z.object({
    name: z.string()
        .min(1, "이름을 입력해주세요.")
        .max(200, "이름은 200자 이내여야 합니다."),

    isClassification: z.enum(["Y", "N"], {
        errorMap: () => ({ message: "분류 여부를 선택해주세요." }),
    }),
});

export type ClassificationLevelsResponseType = z.infer<typeof ClassificationLevelsResponseSchema>;
export type UpdateClassificationLevelsResponseType = z.infer<typeof UpdateClassificationLevelsResponseSchema>;
