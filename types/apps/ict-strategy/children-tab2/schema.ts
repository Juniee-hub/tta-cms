import { z } from 'zod';

export const CreateKeywordRoadmapLinkSchema = z.object({
    techFieldId: z.number()
        .min(1, "기술분야ID값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "기술분야ID값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "기술분야ID값을 입력해주세요." }),

    levelId: z.number()
        .min(1, "levelId값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "levelId값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "levelId값을 입력해주세요." }),
        
    levelId1: z.number()
        .min(1, "levelId1값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "levelId1값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "levelId1값을 입력해주세요." }),

    levelId2: z.number()
        .min(1, "levelId2값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "levelId2값은 9223372036854775807보다 클 수 없습니다.")
        .optional(),

    levelId3: z.number()
        .min(1, "levelId3값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "levelId3값은 9223372036854775807보다 클 수 없습니다.")
        .optional(),

    levelId4: z.number()
        .min(1, "levelId4값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "levelId4값은 9223372036854775807보다 클 수 없습니다.")
        .optional(),

    levelId5: z.number()
        .min(1, "levelId5값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "levelId5값은 9223372036854775807보다 클 수 없습니다.")
        .optional(),

    levelId6: z.number()
        .min(1, "levelId6값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "levelId6값은 9223372036854775807보다 클 수 없습니다.")
        .optional(),

    levelId7: z.number()
        .min(1, "levelId7값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "levelId7값은 9223372036854775807보다 클 수 없습니다.")
        .optional(),

    version: z.number()
        .min(1, "version값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "version값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "version값을 입력해주세요." }),

    ictDetailId: z.number()
        .min(1, "ictDetailId값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "ictDetailId값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "ictDetailId값을 입력해주세요." }),

    targetTechName: z.string()
        .min(1, "표준화대상기술명을 입력해주세요.")
        .max(200, "표준화대상기술명은 200자 이내여야 합니다."),

    startPage: z.number()
        .min(1, "startPage값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "startPage값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "startPage값을 입력해주세요." }),

    endPage: z.number()
        .min(1, "endPage값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "endPage값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "endPage값을 입력해주세요." }),
});

const CreateFocusedStdItemSchema = z.object({
    itemName: z.string()
        .min(1, "항목명을 입력해주세요")
        .max(200, "항목명은 200자 이내여야 합니다."),

    startPage: z.number()
        .min(1, "시작 페이지는 1보다 작을 수 없습니다."),

    endPage: z.number()
        .min(1, "끝 페이지는 1보다 작을 수 없습니다."),
});

export const CreateKeywordStrategyLinkSchema = z.object({
    techFieldId: z.number()
        .min(1, "기술분야ID값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "기술분야ID값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "기술분야ID값을 입력해주세요" }),

    levelId: z.number()
        .min(1, "levelId값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "levelId값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "levelId값을 입력해주세요" }),

    levelId1: z.number()
        .min(1, "levelId1값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "levelId1값은 9223372036854775807보다 클 수 없습니다.")
        .optional(),

    levelId2: z.number()
        .min(1, "levelId2값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "levelId2값은 9223372036854775807보다 클 수 없습니다.")
        .optional(),

    levelId3: z.number()
        .min(1, "levelId3값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "levelId3값은 9223372036854775807보다 클 수 없습니다.")
        .optional(),

    levelId4: z.number()
        .min(1, "levelId4값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "levelId4값은 9223372036854775807보다 클 수 없습니다.")
        .optional(),

    levelId5: z.number()
        .min(1, "levelId5값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "levelId5값은 9223372036854775807보다 클 수 없습니다.")
        .optional(),

    levelId6: z.number()
        .min(1, "levelId6값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "levelId6값은 9223372036854775807보다 클 수 없습니다.")
        .optional(),

    levelId7: z.number()
        .min(1, "levelId7값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "levelId7값은 9223372036854775807보다 클 수 없습니다.")
        .optional(),

    version: z.number()
        .min(1, "version값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "version값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "version값을 입력해주세요" }),

    ictDetailId: z.number()
        .min(1, "ictDetailId값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "ictDetailId값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "ictDetailId값을 입력해주세요" }),

    targetTechName: z.string()
        .min(1, "표준화대상기술명을 입력해주세요")
        .max(200, "표준화대상기술명은 200자 이내여야 합니다."),

    focusedStdItems: z.array(CreateFocusedStdItemSchema)
        .nonempty("중점 표준화 항목 리스트를 입력해주세요"),
});

const UpdateFocusedStdItemSchema = z.object({
    focusedStdItemId: z.number(),
    itemName: z.string(),
    startPage: z.number(),
    endPage: z.number()
});

export const UpdateKeywordStrategyLinkSchema = z.object({
    keywordLinkId: z.number()
        .min(1, "키워드 연결 ID값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "키워드 연결 ID값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== undefined, { message: "키워드 연결 ID값을 입력해주세요" }),
  
    techFieldId: z.number()
        .min(1, "기술분야ID값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "기술분야ID값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== undefined, { message: "기술분야ID값을 입력해주세요" }),
    
    version: z.number()
        .min(1, "version값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "version값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== undefined, { message: "version값을 입력해주세요" }),
  
    ictDetailId: z.number()
        .min(1, "ictDetailId값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "ictDetailId값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== undefined, { message: "ictDetailId값을 입력해주세요" }),
  
    targetTechName: z.string()
        .min(1, "표준화대상기술명을 입력해주세요")
        .max(200, "표준화대상기술명은 200자 이내여야 합니다."),
  
    focusedStdItems: z.array(UpdateFocusedStdItemSchema)
        .refine(items => items.length > 0, { message: "중점 표준화 항목 리스트를 입력해주세요" }),
  
    deleteFocusedStdItemIds: z.array(z.number()).optional()
});

export type CreateKeywordRoadmapLinkType = z.infer<typeof CreateKeywordRoadmapLinkSchema>;
export type CreateKeywordStrategyLinkType = z.infer<typeof CreateKeywordStrategyLinkSchema>;
export type UpdateKeywordStrategyLinkType = z.infer<typeof UpdateKeywordStrategyLinkSchema>;