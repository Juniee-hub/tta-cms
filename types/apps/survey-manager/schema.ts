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

    guideText: z.string()
        .min(1, "안내문구를 입력해주세요.")
        .max(1000, "안내문구는 1000자 이내여야 합니다."),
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

    guideText: z.string()
        .min(1, "안내문구를 입력해주세요.")
        .max(1000, "안내문구는 1000자 이내여야 합니다."),
});

export const UpdateCmsSurveyDetailSchema = z.object({
        surveyId: z.number()
            .min(1, "설문조사ID값은 1보다 작을 수 없습니다.")
            .max(9223372036854775807, "설문조사ID값은 9223372036854775807보다 클 수 없습니다.")
            .refine(val => val !== null, { message: "설문조사ID값을 입력해주세요." }),
        
        questions: z.array(
            z.object({
                questionId: z.number()
                    .min(1, "질문ID는 1보다 작을 수 없습니다.")
                    .max(9223372036854775807, "질문ID는 9223372036854775807보다 클 수 없습니다.")
                    .nullable(),
                questionNum: z.number()
                    .min(1, "문항번호는 1보다 작을 수 없습니다.")
                    .max(9223372036854775807, "문항번호는 9223372036854775807보다 클 수 없습니다."),
                type: z.number()
                    .min(1, "질문유형은 1보다 작을 수 없습니다.")
                    .max(9223372036854775807, "질문유형은 9223372036854775807보다 클 수 없습니다."),
                content: z.string()
                    .min(1, "질문내용을 입력해주세요.")
                    .max(200, "질문내용은 200자 이내여야 합니다."),
                
                options: z.array(
                    z.object({
                        optionId: z.number()
                            .min(1, "설문조사의 선택지ID는 1보다 작을 수 없습니다.")
                            .max(9223372036854775807, "설문조사의 선택지ID는 9223372036854775807보다 클 수 없습니다.")
                            .nullable(),
                        optionNum: z.number()
                            .min(1, "설문조사의 선택지 번호는 1보다 작을 수 없습니다.")
                            .max(9223372036854775807, "설문조사의 선택지 번호는 9223372036854775807보다 클 수 없습니다."),
                        content: z.string()
                            .min(1, "선택지 내용을 입력해주세요.")
                            .max(200, "선택지 내용은 200자 이내여야 합니다.")
                    })
                ).optional(),
                satisfactionLv: z.number().nullable(),
                etcYn: z.string(),
                requiredYn: z.string(),
                multiYn: z.string()
            })
        )
});

export type CreateCmsSurveyType = z.infer<typeof CreateCmsSurveySchema>;
export type UpdateCmsSurveyType = z.infer<typeof UpdateCmsSurveySchema>;
export type UpdateCmsSurveyDetailType = z.infer<typeof UpdateCmsSurveyDetailSchema>;