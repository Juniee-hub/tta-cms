import { z } from 'zod';

export const CreateModelDataSchema = z.object({
    techDivId: z.number({
        required_error: "기술분야를 입력해주세요."
    })
        .min(1, "기술분야값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "기술분야값은 9223372036854775807보다 클 수 없습니다.")
        .refine(value => value !== 0, { message: "기술분야를 입력해주세요." }),

    color: z.string()
        .min(1, "색상은 1자 이상이어야 합니다.")
        .max(200, "색상은 200자 이내여야 합니다.")
        .refine(value => value.trim() !== "", { message: "색상을 입력해주세요" }),

    activeFlag: z.string()
        .min(1, '활성화 여부를 입력해주세요')
        .regex(/^([YN])$/, "활성화 여부는 Y 또는 N 값만 허용합니다."),
    csvfile: z.any().refine((file) => file, 'CSV 파일이 없습니다.'),
    iconfile: z.any().refine((file) => file, '아이콘 이미지 파일이 없습니다.'),
});

export const UpdateViewModelSchema = z.object({
    codeId: z.number()
        .min(1, "데이터 형태 코드값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "데이터 시각화 형태 코드값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "데이터 시각화 형태 코드값을 입력해주세요." }),

    flag: z.string()
        .min(1, '활성화 여부값을 입력해주세요')
        .regex(/^([YN])$/, "활성화 여부는 Y 또는 N 값만 허용합니다."),
});

export const UpdateCmsModelIconImgSchema = z.object({
    modelId: z.number()
        .min(1, "모델 ID값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "모델 ID값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "모델 ID값을 입력해주세요." }),

});

export const CmsUpdateModelColorSchema = z.object({
    modelId: z.number()
        .min(1, "모델 ID값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "모델 ID값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "모델 ID값을 입력해주세요." }),

    color: z.string()
        .min(1, "색상은 1자 이상이어야 합니다.")
        .max(200, "색상은 200자 이내여야 합니다.")
        .refine(value => value.trim() !== "", { message: "색상을 입력해주세요" }),
});

export const CmsUpdateModelActiveFlagSchema = z.object({
    modelId: z.number()
        .min(1, "모델 ID값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "모델 ID값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "모델 ID값을 입력해주세요." }),

    activeFlag: z.string()
        .regex(/^([YN])$/, "활성화 여부는 Y 또는 N 값만 허용합니다.")
        .refine(value => value.trim() !== "", { message: "활성화 여부를 입력해주세요." }),
});

export const UpdateCmsModelDisplayOrderUnitSchema = z.object({
    modelId: z.number()
        .min(1, "모델 ID값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "모델 ID값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "모델 ID값을 입력해주세요." }),

    displayOrder: z.number()
        .min(1, "순서값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "순서값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "순서값을 입력해주세요." }),
});

// 각 스키마의 타입 정의
export type CreateModelDataType = z.infer<typeof CreateModelDataSchema>;
export type UpdateViewModelType = z.infer<typeof UpdateViewModelSchema>;
export type UpdateCmsModelIconImgType = z.infer<typeof UpdateCmsModelIconImgSchema>;
export type CmsUpdateModelColorType = z.infer<typeof CmsUpdateModelColorSchema>;
export type CmsUpdateModelActiveFlagType = z.infer<typeof CmsUpdateModelActiveFlagSchema>;
export type UpdateCmsModelDisplayOrderUnitType = z.infer<typeof UpdateCmsModelDisplayOrderUnitSchema>;