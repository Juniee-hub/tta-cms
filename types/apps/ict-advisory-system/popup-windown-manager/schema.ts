import { z } from 'zod';

// Define schema for uploaded files (File objects)
const fileInstanceSchema = z.custom<File>((val) => val instanceof File, { message: '유효한 파일이 아닙니다' });

// Define a schema for stored file objects (existing files with fileId and fileName)
const imageApiSchema = z.object({
    imageName: z.string().min(1, '이미지 이름이 필요합니다'),
});

const fileOrImageSchema = z.union([fileInstanceSchema, imageApiSchema]);

// Define the schema for CreatePopupWindowRequestDTO
export const CreatePopupWindowRequestSchema = z.object({
    siteCodeId: z.number().int().positive('사이트 코드 ID는 양의 정수여야 합니다'),
    title: z.string({
        required_error: '제목은 필수입니다',
    }).min(1, '제목은 필수입니다').max(300, '제목은 300자 이하여야 합니다'),
    url: z.string({
        required_error: 'URL은 필수입니다',
    }).url('유효한 URL 형식이 아닙니다'),
    positionX: z.number().int().min(0, '가로위치는 0보다 작을 수 없습니다').max(10000, '가로위치는 10000보다 클 수 없습니다'),
    positionY: z.number().int().min(0, '세로위치는 0보다 작을 수 없습니다').max(10000, '세로위치는 10000보다 클 수 없습니다'),
    sizeWidth: z.number().int().min(1, '넓이는 1보다 작을 수 없습니다').max(10000, '넓이는 10000보다 클 수 없습니다'),
    sizeHeight: z.number().int().min(1, '높이는 1보다 작을 수 없습니다').max(10000, '높이는 10000보다 클 수 없습니다'),
    startDate: z.string().min(1, '시작 날짜는 필수입니다'),
    endDate: z.string().min(1, '종료 날짜는 필수입니다'),
    notAgainFlag: z.string().min(1, '다시 보지 않기 플래그는 필수입니다'),
    activeFlag: z.string().min(1, '활성 플래그는 필수입니다'),
    content: z
        .string()
        .refine((val) => val.length > 0, {
            message: '내용은 필수 입력 항목입니다',
        }),
    files: z.array(fileInstanceSchema).min(1, '파일 목록은 비어 있을 수 없습니다').default([]),
});

// Define the schema for UpdatePopupWindowRequestDTO
export const UpdatePopupWindowRequestSchema = z.object({
    popupId: z.number().int().positive('팝업 ID는 양의 정수여야 합니다'),
    title: z.string({
        required_error: '제목은 필수입니다',
    }).min(1, '제목은 필수입니다').max(300, '제목은 300자 이하여야 합니다'),
    url: z.string({
        required_error: 'URL은 필수입니다',
    }).url('유효한 URL 형식이 아닙니다'),
    positionX: z.number().min(0, '가로위치는 0보다 작을 수 없습니다').max(10000, '가로위치는 10000보다 클 수 없습니다'),
    positionY: z.number().min(0, '세로위치는 0보다 작을 수 없습니다').max(10000, '세로위치는 10000보다 클 수 없습니다'),
    sizeWidth: z.number().int().min(1, '넓이는 1보다 작을 수 없습니다').max(10000, '넓이는 10000보다 클 수 없습니다'),
    sizeHeight: z.number().int().min(1, '높이는 1보다 작을 수 없습니다').max(10000, '높이는 10000보다 클 수 없습니다'),
    startDate: z.string().min(1, '시작 날짜는 필수입니다'),
    endDate: z.string().min(1, '종료 날짜는 필수입니다'),
    notAgainFlag: z.string().min(1, '다시 보지 않기 플래그는 필수입니다'),
    activeFlag: z.string().min(1, '활성 플래그는 필수입니다'),
    content: z
        .string()
        .refine((val) => val.length > 0, {
            message: '내용은 필수 입력 항목입니다',
        }),
    deleteFileIds: z.array(z.number().int().positive('삭제 파일 ID는 양의 정수여야 합니다')).optional(),
    files: z.array(fileOrImageSchema).min(1, '파일 목록은 비어 있을 수 없습니다'),
});

// TypeScript types inferred from the schemas
export type CreatePopupWindowFormRequestDTO = z.infer<typeof CreatePopupWindowRequestSchema>;
export type UpdatePopupWindowFormRequestDTO = z.infer<typeof UpdatePopupWindowRequestSchema>;
