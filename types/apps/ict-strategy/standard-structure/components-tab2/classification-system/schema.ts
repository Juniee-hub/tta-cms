import { z } from "zod";

export const UpdateEntrySchema = z.object({
    entryId: z.number()
        .min(1, "엔트리ID 값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "엔트리ID 값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null && val !== undefined, { message: "엔트리ID 값을 입력해주세요." }),

    stdOrg1: z.string()
        .max(200, "표준화기구1은 200자 이내여야 합니다.") 
        .nullable()
        .optional()
        .refine(val => val !== null && val !== undefined && val.length > 0, { message: "표준화기구1을 입력해주세요." }),
    
    stdOrg2: z.string()
        .max(200, "표준화기구2은 200자 이내여야 합니다.") 
        .nullable()
        .optional()
        .refine(val => val !== null && val !== undefined && val.length > 0, { message: "표준화기구2을 입력해주세요." }),
    
    stdOrg3: z.string()
        .max(200, "표준화기구3은 200자 이내여야 합니다.") 
        .nullable()
        .optional()
        .refine(val => val !== null && val !== undefined && val.length > 0, { message: "표준화기구3을 입력해주세요." }),
    

    stdNum: z.string()
        .min(1, "표준번호를 입력해주세요.")
        .max(200, "표준번호는 200자 이내여야 합니다.")
        .refine(val => val !== null && val !== undefined, { message: "표준번호를 입력해주세요." }),

    stdName: z.string()
        .min(1, "표준명을 입력해주세요.")
        .max(200, "표준명은 200자 이내여야 합니다.")
        .refine(val => val !== null && val !== undefined, { message: "표준명을 입력해주세요." }),

    stdDesc: z.string()
        .min(1, "주요내용을 입력해주세요.")
        .max(1200, "주요내용은 1200자 이내여야 합니다.")
        .refine(val => val !== null && val !== undefined, { message: "주요내용을 입력해주세요." }),

    url: z.string()
        .min(1, "URL을 입력해주세요.")
        .max(200, "URL은 200자 이내여야 합니다.")
        .refine(val => val !== null && val !== undefined, { message: "URL을 입력해주세요." }),

    acceptedYear: z.string()
        .min(1, "채택연도를 입력해주세요.")
        .max(200, "채택연도는 200자 이내여야 합니다.")
        .refine(val => val !== null && val !== undefined, { message: "채택연도를 입력해주세요." }),

    fusionService: z.union([
    z.number()
        .min(1, "융합서비스값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "융합서비스값은 9223372036854775807보다 클 수 없습니다."),
    z.string()
])
    .nullable()
    .optional()
    .refine(val => val !== null && val !== undefined, { message: "융합서비스 값을 입력해주세요." }),

});

// Type for UpdateEntryReqDTO
export type UpdateEntryType = z.infer<typeof UpdateEntrySchema>;
