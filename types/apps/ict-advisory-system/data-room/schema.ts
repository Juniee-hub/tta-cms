import { z } from 'zod';

const cleanContent = (content: string) => {
    return content
        .replace(/<[^>]*>/g, '') // Loại bỏ tất cả thẻ HTML
        .replace(/&nbsp;/g, '') // Loại bỏ ký tự không hiển thị
        .trim(); // Xóa khoảng trắng dư thừa
};

// Define schema for uploaded files (File objects)
const fileInstanceSchema = z.custom<File>((val) => val instanceof File, { message: '유효한 파일이 아닙니다' });

// Define a schema for stored file objects (existing files with fileId and fileName)
const imageApiSchema = z.object({
    imageName: z.string().min(1, '이미지 이름이 필요합니다'),
});

const fileOrImageSchema = z.union([fileInstanceSchema, imageApiSchema]);

// Define the schema for CreateRepositoryRequestDTO
export const CreateRepositoryRequestSchema = z.object({
    siteCodeId: z.number().int().positive('사이트 코드 ID는 양의 정수여야 합니다'),
    boardType: z.number().int().positive('게시판 타입은 양의 정수여야 합니다'),
    mainCate: z.number().int().positive('메인 카테고리는 양의 정수여야 합니다'),
    subCate: z.string().min(1, '서브 카테고리는 필수입니다'),
    publishedDate: z.string().min(1, '게시 날짜는 필수입니다'),
    title: z.string().min(1, '제목은 필수입니다'),
    content: z
        .string()
        .transform((val) => cleanContent(val)) // 내용 정리 후 검증
        .refine((val) => val.length > 0, {
            message: '내용은 필수입니다',
        }),
    downloadFlag: z.boolean().optional(),
    files: z.array(fileInstanceSchema).optional(),
});

// Define the schema for UpdateRepositoryRequestDTO
export const UpdateRepositoryRequestSchema = z.object({
    boardId: z.number().int().positive('게시판 ID는 양의 정수여야 합니다'),
    mainCate: z.string().min(1, '메인 카테고리는 필수입니다'),
    subCate: z.string().min(1, '서브 카테고리는 필수입니다'),
    publishedDate: z.string().min(1, '게시 날짜는 필수입니다'),
    title: z.string().min(1, '제목은 필수입니다'),
    content: z
        .string()
        .transform((val) => cleanContent(val)) // 내용 정리 후 검증
        .refine((val) => val.length > 0, {
            message: '내용은 필수입니다',
        }),
    downloadFlag: z.boolean().optional(),
    deleteFileIds: z.array(z.number().int().positive('삭제할 파일 ID는 양의 정수여야 합니다')).optional(),
    files: z.array(fileOrImageSchema).optional(),
});

// TypeScript types inferred from the schemas
export type CreateRepositoryRequestDTO = z.infer<typeof CreateRepositoryRequestSchema>;
export type UpdateRepositoryRequestDTO = z.infer<typeof UpdateRepositoryRequestSchema>;
