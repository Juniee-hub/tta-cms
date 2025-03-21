import { z } from "zod";

export const UpdateEntrySchema = z.object({
    entryId: z.number({
        required_error: "엔트리ID 값은 필수 입력값입니다.",
        invalid_type_error: "엔트리ID 값은 필수 입력값입니다.",
    })
        .min(1, "엔트리ID 값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "엔트리ID 값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "엔트리ID 값을 입력해주세요." }),

    stdOrg1: z.string({
        required_error: "표준화기구1을 입력해주세요.",
        invalid_type_error: "표준화기구1을 입력해주세요.",
    })
        .min(1, "표준화기구1은 1자 이상 입력해야 합니다.")
        .max(200, "표준화기구1은 200자 이내여야 합니다."),

    stdOrg2: z.string({
        required_error: "표준화기구2을 입력해주세요.",
        invalid_type_error: "표준화기구2을 입력해주세요.",
    })
        .min(1, "표준화기구2은 1자 이상 입력해야 합니다.")
        .max(200, "표준화기구2은 200자 이내여야 합니다."),

    stdOrg3: z.string({
        required_error: "표준화기구3을 입력해주세요.",
        invalid_type_error: "표준화기구3을 입력해주세요.",
    })
        .min(1, "표준화기구3은 1자 이상 입력해야 합니다.")
        .max(200, "표준화기구3은 200자 이내여야 합니다."),

    stdNum: z.string({
        required_error: "표준번호를 입력해주세요.",
        invalid_type_error: "표준번호를 입력해주세요.",
    })
        .min(1, "표준번호를 입력해주세요.")
        .max(200, "표준번호는 200자 이내여야 합니다."),

    stdName: z.string({
        required_error: "표준명을 입력해주세요.",
        invalid_type_error: "표준명을 입력해주세요.",
    })
        .min(1, "표준명을 입력해주세요.")
        .max(200, "표준명은 200자 이내여야 합니다."),

    stdDesc: z.string({
        required_error: "주요내용을 입력해주세요.",
        invalid_type_error: "주요내용을 입력해주세요.",
    })
        .min(1, "주요내용을 입력해주세요.")
        .max(1200, "주요내용은 1200자 이내여야 합니다."),

    url: z.string({
        required_error: "URL을 입력해주세요.",
        invalid_type_error: "URL을 입력해주세요.",
    })
        .min(1, "URL을 입력해주세요.")
        .max(200, "URL은 200자 이내여야 합니다."),

    acceptedYear: z.string({
        required_error: "채택연도를 입력해주세요.",
        invalid_type_error: "채택연도를 입력해주세요.",
    })
        .min(1, "채택연도를 입력해주세요.")
        .max(200, "채택연도는 200자 이내여야 합니다."),

    fusionService: z.union([
        z.number({
            required_error: "융합서비스값을 입력해주세요.",
            invalid_type_error: "융합서비스값을 입력해주세요.",
        })
            .min(1, "융합서비스값은 1보다 작을 수 없습니다.")
            .max(9223372036854775807, "융합서비스값은 9223372036854775807보다 클 수 없습니다."),
        z.string({
            required_error: "융합서비스값을 입력해주세요.",
            invalid_type_error: "융합서비스값을 입력해주세요.",
        })
    ])
    .nullable()
    .optional()
    .refine(val => val !== null && val !== undefined, { message: "융합서비스 값을 입력해주세요." }),
});

// Type for UpdateEntryReqDTO
export type UpdateEntryType = z.infer<typeof UpdateEntrySchema>;
