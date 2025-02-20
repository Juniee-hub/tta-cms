import { z } from 'zod';

export const CreatePublicationSchema = z.object({
    mainSection: z.number()
        .min(34, "발간물의 자료 구분 정보 코드값는 34,35 이어야 합니다")
        .max(35, "발간물의 자료 구분 정보 코드값는 34,35 이어야 합니다"),
    
    subSection: z.number()
        .min(37, "발간물의 자료 유형 정보 코드값는 37 ~ 39, 41 ~ 45 이어야 합니다")
        .max(45, "발간물의 자료 유형 정보 코드값는 37, 38, 39, 41, 42, 43, 44, 45 이어야 합니다"),
    
    category: z.number()
        .min(47, "발간물 카테고리 코드값는 47 ~ 54, 56, 57, 59 ~ 62 이어야 합니다")
        .max(62, "발간물 카테고리 코드값는 47 ~ 54, 56, 57, 59 ~ 62 이어야 합니다"),
    
    year: z.number()
        .min(1, "연도는 1 이상이어야 합니다")
        .max(9223372036854775806, "연도는 9223372036854775806 이하만 가능합니다")
        .optional(),
    
    publishedDate: z.date().optional(),
    
    title: z.string()
        .min(1, "발간물 제목은 필수 입력 항목입니다")
        .max(300, "발간물 제목은 1 ~ 300자 까지 가능합니다"),
    
    writer: z.string()
        .min(1, "저자는 필수 입력 항목입니다")
        .max(100, "저자는 1 ~ 100자 까지 가능합니다"),
    
    department: z.string()
        .max(100, "소속은 1 ~ 100자 까지 가능합니다")
        .optional(),
    
    summary: z.string()
        .max(1300, "요약은 1300자 이하만 가능합니다")
        .optional()
});

export const UpdatePublicationSchema = z.object({
    publicationId: z.number()
        .min(1, "발간물 ID는 1 이상이어야 합니다")
        .max(9223372036854775806, "발간물 ID는 9223372036854775806 이하만 가능합니다"),
    
    category: z.number()
        .min(47, "발간물 카테고리 코드값는 47 ~ 54, 56, 57, 59 ~ 62 이어야 합니다")
        .max(62, "발간물 카테고리 코드값는 47 ~ 54, 56, 57, 59 ~ 62 이어야 합니다"),
    
    year: z.number()
        .min(1, "연도는 1 이상이어야 합니다")
        .max(9223372036854775806, "연도는 9223372036854775806 이하만 가능합니다")
        .optional(),
    
    publishedDate: z.date(),
    
    title: z.string()
        .min(1, "발간물 제목은 필수 입력 항목입니다")
        .max(300, "발간물 제목은 1 ~ 300자 까지 가능합니다"),
    
    writer: z.string()
        .min(1, "저자는 필수 입력 항목입니다")
        .max(100, "저자는 1 ~ 100자 까지 가능합니다"),
    
    department: z.string()
        .max(100, "소속은 1 ~ 100자 까지 가능합니다")
        .optional(),
    
    summary: z.string()
        .max(1300, "요약은 1300자 이하만 가능합니다")
        .optional(),
    
    deleteFileIds: z.array(z.number()).optional()
});

export const DeletePublicationSchema = z.object({
    publicationId: z.number()
        .min(1, "발간물 ID는 1 이상이어야 합니다")
        .max(9223372036854775806, "발간물 ID는 9223372036854775806 이하만 가능합니다")
});

export const GetPublicationSchema = z.object({
    mainSection: z.number()
        .min(34, "발간물의 자료 구분 정보 코드값는 34,35 이어야 합니다")
        .max(35, "발간물의 자료 구분 정보 코드값는 34,35 이어야 합니다"),
    
    subSection: z.number()
        .min(37, "발간물의 자료 유형 정보 코드값는 37 ~ 39, 41 ~ 45 이어야 합니다")
        .max(45, "발간물의 자료 유형 정보 코드값는 37, 38, 39, 41, 42, 43, 44, 45 이어야 합니다"),
    
    category: z.number()
        .min(47, "발간물의 카테고리 코드값는 47 ~ 54, 56~ 57, 59 ~ 62 이어야 합니다")
        .optional(),
    
    searchType: z.string()
        .regex(/^(|title|writer|summary)$/, 
            "검색필터는 \"title\", \"writer\", \"summary\" 3 가지 경우만 가능합니다. 철자가 대소문자까지 정확히 일치해야합니다.")
        .optional(),
    
    keyword: z.string()
        .max(300, "검색어는 300자 까지 가능합니다.")
        .optional()
});

export type CreatePublicationType = z.infer<typeof CreatePublicationSchema>;
export type UpdatePublicationType = z.infer<typeof UpdatePublicationSchema>;
export type DeletePublicationType = z.infer<typeof DeletePublicationSchema>;
export type GetPublicationType = z.infer<typeof GetPublicationSchema>; 


export const CreateCmsVideoSchema = z.object({
    videoType: z.number()
        .min(64, "유튜브채널 재생목록 코드는 64 ~ 111 에서 가능합니다")
        .max(111, "유튜브채널 재생목록 코드는 64 ~ 111 에서 가능합니다"),
    
    publishedDate: z.date().optional(),
    
    title: z.string()
        .min(1, "동영상 제목은 필수 입력 항목입니다")
        .max(300, "동영상 제목은 1 ~ 300자 까지 가능합니다"),
    
    activeFlag: z.string()
        .regex(/^[YN]$/, "사용여부는 Y 또는 N만 가능합니다"),
    
    url: z.string()
        .min(1, "동영상 URL은 필수 입력 항목입니다")
        .max(300, "동영상 URL은 1 ~ 300자 까지 가능합니다")
});

export const UpdateCmsVideoSchema = z.object({
    videoId: z.number()
        .min(1, "비디오 ID는 1 이상이어야 합니다")
        .max(9223372036854775806, "비디오 ID는 9223372036854775806 이하만 가능합니다"),
    
    videoType: z.number()
        .min(64, "유튜브채널 재생목록 코드는 64 ~ 111 에서 가능합니다")
        .max(111, "유튜브채널 재생목록 코드는 64 ~ 111 에서 가능합니다"),
    
    publishedDate: z.date().optional(),
    
    title: z.string()
        .min(1, "동영상 제목은 필수 입력 항목입니다")
        .max(300, "동영상 제목은 1 ~ 300자 까지 가능합니다"),
    
    activeFlag: z.string()
        .regex(/^[YN]$/, "사용여부는 Y 또는 N만 가능합니다"),
    
    url: z.string()
        .min(1, "동영상 URL은 필수 입력 항목입니다")
        .max(300, "동영상 URL은 1 ~ 300자 까지 가능합니다")
});

export type CreateCmsVideoType = z.infer<typeof CreateCmsVideoSchema>;
export type UpdateCmsVideoType = z.infer<typeof UpdateCmsVideoSchema>;