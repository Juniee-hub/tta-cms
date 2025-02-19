import { z } from 'zod';

const cleanContent = (content: string) => {
    return content
        .replace(/<[^>]*>/g, "") // Loại bỏ tất cả thẻ HTML
        .replace(/&nbsp;/g, "") // Loại bỏ ký tự không hiển thị
        .trim(); // Xóa khoảng trắng dư thừa
};

export const CreatePrivacyPolicySchema = z.object({
    siteCodeId: z.number()
        .min(2, "사이트 코드는 2만 가능합니다")
        .max(2, "사이트 코드는 2만 가능합니다"),
    
    title: z.string()
        .min(1, "제목은 필수 입력 항목입니다")
        .max(300, "제목은 1 ~ 300자 이하만 가능합니다"),
    
    content: z.string()
        .transform((val) => cleanContent(val)) // Làm sạch nội dung trước khi kiểm tra
        .refine((val) => val.length > 0, {
            message: "약관 내용은 필수값입니다",
        }),
    
    activeFlag: z.string()
        .min(1, "사용여부는 필수 입력 항목입니다")
        .regex(/^[YN]$/, "사용여부는 Y 또는 N만 가능합니다"),
    
    displayOrder: z.number()
        .min(1, "노출순서는 1 이상만 가능합니다")
        .max(9223372036854775806, "노출순서는 9223372036854775806 이하만 가능합니다")
});

export const UpdatePrivacyPolicySchema = z.object({
    privacyPolicyId: z.number()
        .min(1, "개인정보 약관 ID는 1 이상이어야 합니다")
        .max(9223372036854775806, "개인정보 약관 ID는 9223372036854775806 이하만 가능합니다"),
    
    title: z.string()
        .min(1, "제목은 필수 입력 항목입니다")
        .max(300, "제목은 1 ~ 300자 이하만 가능합니다"),
    
    content: z.string()
            .transform((val) => cleanContent(val)) // Làm sạch nội dung trước khi kiểm tra
            .refine((val) => val.length > 0, {
                message: "약관 내용은 필수값입니다",
            }),
    
    activeFlag: z.string()
        .min(1, "사용여부는 필수 입력 항목입니다")
        .regex(/^[YN]$/, "사용여부는 Y 또는 N만 가능합니다"),
    
    displayOrder: z.number()
        .min(1, "노출순서는 1 이상만 가능합니다")
        .max(9223372036854775806, "노출순서는 9223372036854775806 이하만 가능합니다")
});

export const GetPrivacyPolicySchema = z.object({
    siteCodeId: z.number()
        .min(2, "사이트 코드 ID는 2(포털)만 가능합니다")
        .max(2, "사이트 코드 ID는 2(포털)만 가능합니다"),
    
    searchType: z.string()
        .regex(/^(|title)$/, "검색필터는 \"title\" 만 가능합니다. 철자가 대소문자까지 정확히 일치해야합니다")
        .optional(),
    
    keyword: z.string()
        .max(300, "검색어는 300자 까지 가능합니다")
        .optional()
});

export type CreatePrivacyPolicyType = z.infer<typeof CreatePrivacyPolicySchema>;
export type UpdatePrivacyPolicyType = z.infer<typeof UpdatePrivacyPolicySchema>;
export type GetPrivacyPolicyType = z.infer<typeof GetPrivacyPolicySchema>; 