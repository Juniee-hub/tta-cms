import { z } from 'zod';

const cleanContent = (content: string) => {
    return content
        .replace(/<[^>]*>/g, '')
        .replace(/&nbsp;/g, '')
        .trim();
};

const fileInstanceSchema = z.custom<File>((val) => val instanceof File, { message: '유효한 파일이 아닙니다' });

const imageApiSchema = z.object({
    name: z.string().min(1, '이미지 이름이 필요합니다'),
});

const fileOrImageSchema = z.union([fileInstanceSchema, imageApiSchema]);

export const CreateRepositoryRequestSchema = z.object({
    // siteCodeId: z.number().int().positive('사이트 코드 ID는 양의 정수여야 합니다'),
    // boardType: z.number().int().positive('게시판 타입은 양의 정수여야 합니다'),
    // mainCate: z.number().int().positive('메인 카테고리는 양의 정수여야 합니다'),
    // subCate: z.number().int().positive('서브 카테고리는 양의 정수여야 합니다'),
    // siteCodeId: z.number().int().positive('사이트 코드 ID는 필수입니다.'),
    // boardType: z.number().int().positive('게시판 타입은 필수입니다.'),
    mainCate: z.number().int().positive('메인 카테고리는 필수입니다.'),
    subCate: z.number().int().positive('서브 카테고리는 필수입니다.'),
    publishedDate: z.string().min(1, '게시 날짜는 필수입니다'),
    title: z.string().min(1, '제목은 필수입니다'),
    // content: z
    //     .string()
    //     .transform((val) => cleanContent(val))
    //     .refine((val) => val.length > 0, {
    //         message: '내용은 필수입니다',
    //     }),
    downloadFlag: z.preprocess((val) => (val === 'N' ? false : true), z.boolean().optional()),
    // files: z.array(fileOrImageSchema).optional(),
});

export const UpdateRepositoryRequestSchema = z.object({
    // boardId: z.number().int().positive('게시판 ID는 양의 정수여야 합니다'),
    // mainCate: z.number().int().positive('메인 카테고리는 양의 정수여야 합니다'),
    // subCate: z.number().int().positive('서브 카테고리는 양의 정수여야 합니다'),
    boardId: z.number().int().positive('게시판 ID는 필수입니다.'),
    mainCate: z.number().int().positive('메인 카테고리는 필수입니다.'),
    subCate: z.number().int().positive('서브 카테고리는 필수입니다.'),
    publishedDate: z.string().min(1, '게시 날짜는 필수입니다'),
    title: z.string().min(1, '제목은 필수입니다'),
    // content: z
    //     .string()
    //     .transform((val) => cleanContent(val))
    //     .refine((val) => val.length > 0, {
    //         message: '내용은 필수입니다',
    //     }),
    downloadFlag: z.preprocess((val) => (val === 'N' ? false : true), z.boolean().optional()),
    // deleteFileIds: z.array(z.number().int().positive('삭제할 파일 ID는 양의 정수여야 합니다')).optional(),
    deleteFileIds: z.array(z.number().int().positive('삭제할 파일 ID는 필수입니다.')).optional(),
    // files: z.array(fileOrImageSchema).optional(),
});

export type CreateRepositoryRequestDTOSchema = z.infer<typeof CreateRepositoryRequestSchema>;
export type UpdateRepositoryRequestDTOSchema = z.infer<typeof UpdateRepositoryRequestSchema>;

// 250317
export const UpdateCmsRepositoryLinkReqDTO = z.object({
    boardId: z.number().int().positive('알림마당ID값은 필수값입니다.'),
    url: z.string({
        required_error: 'url은 필수 입력값입니다',
    }).min(1, 'url은 필수 입력값입니다'),
});

export type UpdateCmsRepositoryLinkReqDTOType = z.infer<typeof UpdateCmsRepositoryLinkReqDTO>;
