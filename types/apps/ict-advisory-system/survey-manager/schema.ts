import { z } from 'zod';

export const CreateCmsSurveySchema = z.object({
    category: z.number()
        .min(1, "구분값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "구분값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "구분값을 입력해주세요." }),

    activeFlag: z.string()
        .min(1, "활성여부를 입력해주세요.")
        .regex(/^([YN])$/, "활성여부는 Y 또는 N 값만 허용합니다."),

    surveyName: z.string()
        .min(1, "설문명을 입력해주세요.")
        .max(200, "설문명은 200자 이내여야 합니다.")
});

export const UpdateCmsSurveySchema = z.object({
    surveyId: z.number()
        .min(1, "설문조사ID값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "설문조사ID값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "설문조사ID값을 입력해주세요." }),

    category: z.number()
        .min(1, "구분값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "구분값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "구분값을 입력해주세요." }),

    activeFlag: z.string()
        .min(1, "활성여부를 입력해주세요.")
        .regex(/^([YN])$/, "활성여부는 Y 또는 N 값만 허용합니다."),

    surveyName: z.string()
        .min(1, "설문명을 입력해주세요.")
        .max(200, "설문명은 200자 이내여야 합니다.")
});

export type CreateCmsSurveyType = z.infer<typeof CreateCmsSurveySchema>;
export type UpdateCmsSurveyType = z.infer<typeof UpdateCmsSurveySchema>;