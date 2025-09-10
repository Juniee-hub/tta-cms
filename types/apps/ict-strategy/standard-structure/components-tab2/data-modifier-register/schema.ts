import { z } from 'zod';

export const CreateEntrySchema = z.object({
    levelId: z.number({
        required_error: "레벨ID 값을 입력해주세요"
    })
        // .min(1, "레벨ID 값은 1보다 작을 수 없습니다.")
        .min(1, "레벨ID 값은 필수입니다.")
        .max(9223372036854775807, "레벨ID 값 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "레벨ID 값을 입력해주세요" }),

    levelId1: z.number()
        // .min(1, "레벨1 ID 값은 1보다 작을 수 없습니다.")
        .min(1, "레벨1 ID 값은 필수입니다.")
        .max(9223372036854775807, "레벨1 ID 값 9223372036854775807보다 클 수 없습니다.")
        .optional(),
    
    levelId2: z.number()
        // .min(1, "레벨2 ID 값은 1보다 작을 수 없습니다.")
        .min(1, "레벨2 ID 값은 필수입니다.")
        .max(9223372036854775807, "레벨2 ID 값 9223372036854775807보다 클 수 없습니다.")
        .optional(),
    
    levelId3: z.number()
        // .min(1, "레벨3 ID 값은 1보다 작을 수 없습니다.")
        .min(1, "레벨3 ID 값은 필수입니다.")
        .max(9223372036854775807, "레벨3 ID 값 9223372036854775807보다 클 수 없습니다.")
        .optional(),
    
    levelId4: z.number()
        // .min(1, "레벨4 ID 값은 1보다 작을 수 없습니다.")
        .min(1, "레벨4 ID 값은 필수입니다.")
        .max(9223372036854775807, "레벨4 ID 값 9223372036854775807보다 클 수 없습니다.")
        .optional(),
    
    levelId5: z.number()
        // .min(1, "레벨5 ID 값은 1보다 작을 수 없습니다.")
        .min(1, "레벨5 ID 값은 필수입니다.")
        .max(9223372036854775807, "레벨5 ID 값 9223372036854775807보다 클 수 없습니다.")
        .optional(),
    
    levelId6: z.number()
        // .min(1, "레벨6 ID 값은 1보다 작을 수 없습니다.")
        .min(1, "레벨6 ID 값은 필수입니다.")
        .max(9223372036854775807, "레벨6 ID 값 9223372036854775807보다 클 수 없습니다.")
        .optional(),
    
    levelId7: z.number()
        // .min(1, "레벨7 ID 값은 1보다 작을 수 없습니다.")
        .min(1, "레벨7 ID 값은 필수입니다.")
        .max(9223372036854775807, "레벨7 ID 값 9223372036854775807보다 클 수 없습니다.")
        .optional(),
    

    stdOrg1: z.string({
        required_error: "표준화기구1을 입력해주세요"
    })
        .min(1, "표준화기구1을 입력해주세요")
        .max(200, "표준화기구1은 200자 이내여야 합니다."),

    stdOrg2: z.string({
        required_error: "표준화기구2를 입력해주세요"
    })
        // .min(1, "표준화기구2를 입력해주세요")
        .max(200, "표준화기구2는 200자 이내여야 합니다.")
        .optional(),

    stdOrg3: z.string({
        required_error: "표준화기구3을 입력해주세요"
    })
        // .min(1, "표준화기구3을 입력해주세요")
        .max(200, "표준화기구3은 200자 이내여야 합니다.")
        .optional(),

    stdNum: z.string({
        required_error: "표준번호를 입력해주세요"
    })
        // .min(1, "표준번호를 입력해주세요")
        .max(200, "표준번호는 200자 이내여야 합니다."),

    stdName: z.string({
        required_error: "표준명을 입력해주세요"
    })
        .min(1, "표준명을 입력해주세요")
        .max(200, "표준명은 200자 이내여야 합니다."),

    stdDesc: z.string({
        required_error: "주요내용을 입력해주세요"
    })
        .min(1, "주요내용을 입력해주세요")
        .max(1200, "주요내용은 1200자 이내여야 합니다."),

    url: z.string({
        required_error: "url을 입력해주세요"
    })
        // .min(1, "url을 입력해주세요")
        .max(200, "url은 200자 이내여야 합니다.")
        .optional(),

    acceptedYear: z.string({
        required_error: "채택연도를 입력해주세요"
    })
        // .min(1, "채택연도를 입력해주세요")
        .max(200, "채택연도는 200자 이내여야 합니다.")
        .optional(),

    fusionService: z.union([
        z.number({
            required_error: "융합서비스 값을 입력해주세요"
        })
            .min(1, "융합서비스값은 1보다 작을 수 없습니다.")
            .max(9223372036854775807, "융합서비스값은 9223372036854775807보다 클 수 없습니다."),
        z.string({
            required_error: "융합서비스 값을 입력해주세요"
        })
    ])
    .refine(val => val !== null && val !== undefined, { message: "융합서비스 값을 입력해주세요." })
    .optional(),
});

export type CreateEntryType = z.infer<typeof CreateEntrySchema>;