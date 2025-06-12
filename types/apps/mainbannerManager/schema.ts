import { z } from 'zod';

const ContentSchema = z.object({
    contentId: z.number().nullable(),
    contentName: z.string().nullable(),
    contentOrder: z.number()
});

const FileTypeSchema = z.object({
    file: z.custom<File>(),
    fileId: z.string().optional(),
    fileName: z.string().optional(),
    fileSize: z.number().optional(),
});

//#region 등록 - 메인배너
export const MainBannerFormSchema = z.object({
    siteCodeId: z.number()
        .min(2, "사이트 코드는 2만 가능합니다")
        .max(2, "사이트 코드는 2만 가능합니다"),
    
    // type: z.string(
    //     {
    //         required_error: "배너그룹은 필수 입력 항목입니다",
    //         invalid_type_error: "배너그룹은 필수 입력 항목입니다"
    //     }
    // )
    //     .regex(/^(banner|carousel)$/, "배너그룹은 캐러셀 또는 배너 중 하나를 선택하셔야 합니다."),
    
    activeFlag: z.string()
        .min(1, "사용여부는 필수 입력 항목입니다")
        .regex(/^[YN]$/, "사용여부는 Y 또는 N만 가능합니다"),
    
    title: z.string()
        .min(1, "배너명은 필수 입력 항목입니다")
        .max(300, "배너명은 1 ~ 300자 이하만 가능합니다"),
    
    url: z.string()
        .min(1, "링크는 필수 입력 항목입니다")
        .max(300, "링크는 1 ~ 300자 이하만 가능합니다"),
    
    displayOrder: z.preprocess(
        (val) => {
            const num = Number(val);
            return isNaN(num) ? undefined : num;
        },
        z.number({
            invalid_type_error: "숫자만 입력 가능합니다",
            required_error: "표출 순서는 필수 입력 항목입니다"
        })
            .min(1, "표출 순서는 1 이상만 가능합니다")
            .max(9223372036854775806, "표출 순서는 9223372036854775806 이하만 가능합니다")
    ),
    
    contents: z.array(z.string())
        .min(1, "콘텐츠는 필수 입력 항목입니다"),

    file: z.custom<File>((val) => {
        return val !== null && val !== undefined && val !== '' && val instanceof File || 
        (val instanceof FileList && val.length > 0 && val[0] instanceof File);
    }, "이미지는 필수 입력 항목입니다"),
});
//#endregion

//#region 수정 - 메인배너
export const MainBannerUpdateFormSchema = z.object({
    siteCodeId: z.number()
        .min(2, "사이트 코드는 2만 가능합니다")
        .max(2, "사이트 코드는 2만 가능합니다"),
    
    bannerId: z.number()
        .min(1, "배너 ID는 1 이상이어야 합니다")
        .max(9223372036854775806, "배너 ID는 9223372036854775806 이하만 가능합니다"),
    
    // type: z.string(
    //     {
    //         required_error: "배너그룹은 필수 입력 항목입니다",
    //         invalid_type_error: "배너그룹은 필수 입력 항목입니다"
    //     }
    // )
    //     .regex(/^(banner|carousel)$/, "배너그룹은 배너 또는 캐러셀 중 하나를 선택하셔야 합니다."),
    
    title: z.string()
        .min(1, "배너명은 필수 입력 항목입니다")
        .max(300, "배너명은 1 ~ 300자 이하만 가능합니다"),
    
    url: z.string()
        .min(1, "링크는 필수 입력 항목입니다")
        .max(300, "링크는 1 ~ 300자 이하만 가능합니다"),
    
    displayOrder: z.preprocess(
        (val) => {
            const num = Number(val);
            return isNaN(num) ? undefined : num;
        },
        z.number({
            invalid_type_error: "숫자만 입력 가능합니다",
            required_error: "표출 순서는 필수 입력 항목입니다"
        })
            .min(1, "표출 순서는 1 이상만 가능합니다")
            .max(9223372036854775806, "표출 순서는 9223372036854775806 이하만 가능합니다")
    ),
    
    activeFlag: z.string()
        .min(1, "사용여부는 필수 입력 항목입니다")
        .regex(/^[YN]$/, "사용여부는 Y 또는 N만 가능합니다"),
    
    contents: z.array(ContentSchema)
        .min(1, "콘텐츠는 필수 입력 항목입니다"),
    
    deleteContentIds: z.array(z.number()).optional(),

    file: z.custom<File>((val) => {
        return val !== null && val !== undefined && val !== '' && val instanceof File || 
        (val instanceof FileList && val.length > 0 && val[0] instanceof File);
    }, "이미지는 필수 입력 항목입니다"),
});
//#endregion

export type FileType = z.infer<typeof FileTypeSchema>;
export type MainBannerFormType = z.infer<typeof MainBannerFormSchema>;
export type MainBannerUpdateFormType = z.infer<typeof MainBannerUpdateFormSchema>;
