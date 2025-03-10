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
    fileName: z.string().min(1, '이미지 이름이 필요합니다'),
});

const fileOrImageSchema = z.union([fileInstanceSchema, imageApiSchema]);

// Define the schema for CreateNoticeRequestDTO
export const CreateNoticeRequestSchema = z.object({
    title: z.string(
        {
            required_error: '제목은 필수입니다',
        }
    ).min(1, '제목은 필수입니다'),
    showFlag: z.string(
        {
            required_error: '활성 플래그는 필수입니다',
        }
    ).min(1, '활성 플래그는 필수입니다'),
    // content: z
    //     .string()
    //     .transform((val) => cleanContent(val)) // Làm sạch nội dung trước khi kiểm tra
    //     .refine((val) => val.length > 0, {
    //         message: '약관 내용은 필수값입니다',
    //     }),
    // files: z.array(fileOrImageSchema).min(1, '파일 목록은 비어 있을 수 없습니다'),
});

// Define the schema for UpdateNoticeRequestDTO
export const UpdateNoticeRequestSchema = z.object({
    boardId: z.number().int().positive('팝업 ID는 양의 정수여야 합니다'),
    title: z.string(
        {
            required_error: '제목은 필수입니다',
        }
    ).min(1, '제목은 필수입니다'),
    showFlag: z.string(
        {
            required_error: '활성 플래그는 필수입니다',
        }
    ).min(1, '활성 플래그는 필수입니다'),
    // content: z
    //     .string()
    //     .transform((val) => cleanContent(val)) // Làm sạch nội dung trước khi kiểm tra
    //     .refine((val) => val.length > 0, {
    //         message: '약관 내용은 필수값입니다',
    //     }),
    deleteFileIds: z.array(z.number().int().positive('삭제 파일 ID는 양의 정수여야 합니다')).optional(),
    // files: z.array(fileOrImageSchema).min(1, '파일 목록은 비어 있을 수 없습니다'),
});

// TypeScript types inferred from the schemas
export type CreateNoticeRequestDTOSchema = z.infer<typeof CreateNoticeRequestSchema>;
export type UpdateNoticeRequestDTOSchema = z.infer<typeof UpdateNoticeRequestSchema>;
