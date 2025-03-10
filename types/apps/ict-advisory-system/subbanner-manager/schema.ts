import { z } from 'zod';

// Define schema for uploaded files (File objects)
const fileInstanceSchema = z.custom<File>((val) => val instanceof File, { message: '유효한 파일이 아닙니다' });

// Define a schema for stored file objects (existing files with fileId and fileName)
const imageApiSchema = z.object({
    imageName: z.string().min(1, '이미지 이름이 필요합니다'),
});

const fileOrImageSchema = z.union([fileInstanceSchema, imageApiSchema]);

export const CreateSubBannerSchema = z.object({
    siteCodeId: z.number(),

    title: z.string().min(1, '배너명은 필수 입력 항목입니다').max(300, '배너명은 1 ~ 300자 이하만 가능합니다'),

    url: z.string().url('올바른 URL 형식을 입력해주세요.').max(1000, 'URL은 1000자 이내여야 합니다.'),

    activeFlag: z
        .string()
        .min(1, '사용여부는 필수 입력 항목입니다')
        .regex(/^[YN]$/, '사용여부는 Y 또는 N만 가능합니다'),

    displayOrder: z.number().min(1, '정렬 순서를 입력해주세요.').max(9223372036854775807, '정렬 순서 값이 너무 큽니다.'),
    files: z.array(fileInstanceSchema).min(1, '파일 목록은 비어 있을 수 없습니다'),
});

export const UpdateSubBannerSchema = z.object({
    bannerId: z.number().min(1, '배너 ID는 1 이상이어야 합니다').max(9223372036854775806, '배너 ID는 9223372036854775806 이하만 가능합니다'),
    deleteFileIds: z.array(z.number().int().positive()).optional(),
    title: z.string().min(1, '배너명은 필수 입력 항목입니다').max(300, '배너명은 1 ~ 300자 이하만 가능합니다'),

    url: z.string().url('올바른 URL 형식을 입력해주세요.').max(1000, 'URL은 1000자 이내여야 합니다.'),

    activeFlag: z
        .string()
        .min(1, '사용여부는 필수 입력 항목입니다')
        .regex(/^[YN]$/, '사용여부는 Y 또는 N만 가능합니다'),

    displayOrder: z.number().min(1, '정렬 순서를 입력해주세요.').max(9223372036854775807, '정렬 순서 값이 너무 큽니다.'),
    // files: z.array(fileOrImageSchema).min(1, '파일 목록은 비어 있을 수 없습니다'),
});

export type UpdateSubBannerType = z.infer<typeof UpdateSubBannerSchema>;
export type CreateSubBannerType = z.infer<typeof CreateSubBannerSchema>;
