import { z } from "zod";

export const CsvFileSchema = z.object({
    modelId: z.number()
        .min(1, "모델 ID값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "모델 ID값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "모델 ID값을 입력해주세요." }),
});

export const UpdateEntrySchema = z.object({
    entryId: z.number()
        .min(1, "엔트리ID 값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "엔트리ID 값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "엔트리ID 값을 입력해주세요." }),

    stdOrg1: z.string()
        .min(1, "표준화기구1은 1자 이상 입력해야 합니다.")
        .max(200, "표준화기구1은 200자 이내여야 합니다."),

    stdOrg2: z.string()
        .min(1, "표준화기구2은 1자 이상 입력해야 합니다.")
        .max(200, "표준화기구2은 200자 이내여야 합니다."),

    stdOrg3: z.string()
        .min(1, "표준화기구3은 1자 이상 입력해야 합니다.")
        .max(200, "표준화기구3은 200자 이내여야 합니다."),

    stdNum: z.string()
        .min(1, "표준번호를 입력해주세요.")
        .max(200, "표준번호는 200자 이내여야 합니다."),

    stdName: z.string()
        .min(1, "표준명을 입력해주세요.")
        .max(200, "표준명은 200자 이내여야 합니다."),

    stdDesc: z.string()
        .min(1, "주요내용을 입력해주세요.")
        .max(1200, "주요내용은 1200자 이내여야 합니다."),

    url: z.string()
        .min(1, "URL을 입력해주세요.")
        .max(200, "URL은 200자 이내여야 합니다."),

    acceptedYear: z.string()
        .min(1, "채택연도를 입력해주세요.")
        .max(200, "채택연도는 200자 이내여야 합니다."),

    fusionService: z.number()
        .min(1, "융합서비스값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "융합서비스값은 9223372036854775807보다 클 수 없습니다.")
});

export const UpdateLevelEntryDisplayOrderUnitSchema = z.object({
    entryId: z.number()
        .min(1, "엔트리ID 값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "엔트리ID 값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "엔트리ID 값을 입력해주세요." }),

    displayOrder: z.number()
        .min(1, "표출 순서값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "표출 순서값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "표출 순서값을 입력해주세요." }),
});

// Type for UpdateEntryReqDTO
export type CsvFileType = z.infer<typeof CsvFileSchema>;
export type UpdateEntryType = z.infer<typeof UpdateEntrySchema>;
export type UpdateLevelEntryDisplayOrderUnitType = z.infer<typeof UpdateLevelEntryDisplayOrderUnitSchema>;
