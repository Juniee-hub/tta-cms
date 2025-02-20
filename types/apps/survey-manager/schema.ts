import { z } from 'zod';

export const CreateCmsSurveySchema = z.object({
    category: z.number()
        .min(1, "구분값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "구분값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "구분값을 입력해주세요." }),

    activeFlag: z.string()
        .regex(/^([YN])$/, "활성여부는 Y 또는 N 값만 허용합니다.")
        .refine(value => value.trim() !== "", { message: "활성여부를 입력해주세요." }),

    surveyName: z.string()
        .min(1, "설문명을 입력해주세요")
        .max(200, "설문명은 200자 이내여야 합니다."),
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
        .regex(/^([YN])$/, "활성여부는 Y 또는 N 값만 허용합니다.")
        .refine(value => value.trim() !== "", { message: "활성여부를 입력해주세요." }),

    surveyName: z.string()
        .min(1, "설문명을 입력해주세요")
        .max(200, "설문명은 200자 이내여야 합니다."),
});

export const SurveyDetailSchema = z.object({
    surveyId: z.number()
        .min(1, "설문조사ID값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "설문조사ID값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "설문조사ID값을 입력해주세요." }),

    num: z.number()
        .min(1, "번호는 1보다 작을 수 없습니다."),

    type: z.number()
        .min(1, "유효하지 않은 유형입니다."),

    content: z.string()
        .min(1, "내용을 입력해주세요")
        .max(500, "내용은 500자 이내여야 합니다."),

    optionDetails: z.array(
        z.object({
            num: z.number()
                .min(1, "옵션 번호는 1보다 작을 수 없습니다."),
            
            content: z.string()
                .min(1, "옵션 내용을 입력해주세요")
                .max(500, "옵션 내용은 500자 이내여야 합니다.")
        }).optional()
    ).nullable(),
});

export const CreateCmsSurveyDetailSchema = z.object({
    surveyId: z.number()
        .min(1, "설문조사ID값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "설문조사ID값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "설문조사ID값을 입력해주세요." }),

    surveyDetails: z.array(SurveyDetailSchema)
        .nonempty("설문조사 하위항목을 입력해주세요."),
});

export const UpdateCmsSurveyDetailSchema = z.object({
    surveyId: z.number()
        .min(1, "설문조사ID값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "설문조사ID값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "설문조사ID값을 입력해주세요." }),

    surveyUpdateDetails: z.array(
        z.object({
            questionId: z.number(),
            num: z.number(),
            type: z.number(),
            content: z.string().min(1, "내용을 입력해주세요."),
            optionUpdateDetails: z.array(
                z.object({
                    optionId: z.number().nullable(),
                    num: z.number(),
                    content: z.string().min(1, "옵션 내용을 입력해주세요."),
                }).optional()
            ).nullable()
        })
    ).nonempty({ message: "설문조사 하위항목을 입력해주세요." })
});

export type CreateCmsSurveyType = z.infer<typeof CreateCmsSurveySchema>;
export type UpdateCmsSurveyType = z.infer<typeof UpdateCmsSurveySchema>;
export type CreateCmsSurveyDetailType = z.infer<typeof CreateCmsSurveyDetailSchema>;
export type UpdateCmsSurveyDetailType = z.infer<typeof UpdateCmsSurveyDetailSchema>;