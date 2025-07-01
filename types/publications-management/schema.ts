import { z } from 'zod';

// Define schema for uploaded files (File objects)
const fileInstanceSchema = z.custom<File>((val) => val instanceof File, { message: '유효한 파일이 아닙니다' });

// Define a schema for stored file objects (existing files with fileId and fileName)
const storedFileSchema = z.object({
    fileId: z.number().positive('fileId는 필수 입력 항목입니다'),
    fileName: z.string().min(1, 'fileName는 필수 입력 항목입니다'),
});

export const CreatePublicationSchema = z.object({
    // mainSection: z.number().min(34, '발간물의 자료 구분 정보 코드값는 34,35 이어야 합니다').max(35, '발간물의 자료 구분 정보 코드값는 34,35 이어야 합니다'),

    // subSection: z.number().min(37, '발간물의 자료 유형 정보 코드값는 37 ~ 39, 41 ~ 45 이어야 합니다').max(45, '발간물의 자료 유형 정보 코드값는 37, 38, 39, 41, 42, 43, 44, 45 이어야 합니다'),

    category: z.number({
        invalid_type_error: "발간물 구분은 필수 입력 항목입니다",
        required_error: "발간물 구분은 필수 입력 항목입니다"
    }).min(1, '발간물 구분은 필수 입력 항목입니다').nullable(),

    year: z.number()
        .min(1, '연도는 1 이상이어야 합니다')
        .max(9223372036854775806, '연도는 9223372036854775806 이하만 가능합니다')
        .nullable(),

    publishedDate: z.string({
        invalid_type_error: "발행일은 필수 입력 항목입니다",
        required_error: "발행일은 필수 입력 항목입니다"
    }).min(1, '발행일은 필수 입력 항목입니다'),

    title: z.string({
        invalid_type_error: "발간물 제목은 필수 입력 항목입니다",
        required_error: "발간물 제목은 필수 입력 항목입니다"
    }).min(1, '발간물 제목은 필수 입력 항목입니다').max(300, '발간물 제목은 1 ~ 300자 까지 가능합니다'),

    writer: z.string({
        invalid_type_error: "저자는 필수 입력 항목입니다",
        required_error: "저자는 필수 입력 항목입니다"
    }).min(1, '저자는 필수 입력 항목입니다').max(100, '저자는 1 ~ 100자 까지 가능합니다'),

    department: z.string({
        invalid_type_error: "소속은 필수 입력 항목입니다",
        required_error: "소속은 필수 입력 항목입니다"
    }).min(1, '소속은 필수 입력 항목입니다').max(100, '소속은 1 ~ 100자 까지 가능합니다'),

    summary: z.string({
        invalid_type_error: "요약은 1300자 이하만 가능합니다",
        required_error: "요약은 1300자 이하만 가능합니다"
    }).max(1300, '요약은 1300자 이하만 가능합니다').optional(),

    pinnedFlag: z
        .enum(['Y', 'N'], {
            required_error: '상단고정 여부를 선택해주세요',
        })
        .describe('상단고정 여부'),

    files: z.array(fileInstanceSchema).min(1, '파일 목록은 비어 있을 수 없습니다').default([]),

    htmlDirPath: z.union([
        z.literal(''),
        z.string().regex(/^\/[a-zA-Z0-9_-]*$/, 'HTML 패키지 경로는 영문자, 숫자, 특수문자만 입력 가능합니다')
        .max(100, 'HTML 패키지 경로는 100자 이하만 가능합니다')
    ]).optional()
});

export const UpdatePublicationSchema = z.object({
    // publicationId: z.number().min(1, '발간물 ID는 1 이상이어야 합니다').max(9223372036854775806, '발간물 ID는 9223372036854775806 이하만 가능합니다'),

    category: z.number({
        invalid_type_error: "발간물 구분은 필수 입력 항목입니다",
        required_error: "발간물 구분은 필수 입력 항목입니다"
    }).min(1, '발간물 구분은 필수 입력 항목입니다').nullable(),

    year: z.number({
        invalid_type_error: "연도는 1 이상이어야 합니다",
        required_error: "연도는 1 이상이어야 합니다"
    }).min(1, '연도는 1 이상이어야 합니다').max(9223372036854775806, '연도는 9223372036854775806 이하만 가능합니다')
        .nullable(),

    publishedDate: z.string({
        invalid_type_error: "발행일은 필수 입력 항목입니다",
        required_error: "발행일은 필수 입력 항목입니다"
    }).min(1, '발행일은 필수 입력 항목입니다'),

    title: z.string({
        invalid_type_error: "발간물 제목은 필수 입력 항목입니다",
        required_error: "발간물 제목은 필수 입력 항목입니다"
    }).min(1, '발간물 제목은 필수 입력 항목입니다').max(300, '발간물 제목은 1 ~ 300자 까지 가능합니다'),

    writer: z.string({
        invalid_type_error: "저자는 필수 입력 항목입니다",
        required_error: "저자는 필수 입력 항목입니다"
    }).min(1, '저자는 필수 입력 항목입니다').max(100, '저자는 1 ~ 100자 까지 가능합니다'),

    department: z.string({
        invalid_type_error: "소속은 필수 입력 항목입니다",
        required_error: "소속은 필수 입력 항목입니다"
    }).min(1, '소속은 필수 입력 항목입니다').max(100, '소속은 1 ~ 100자 까지 가능합니다'),

    summary: z.string({
        invalid_type_error: "요약은 1300자 이하만 가능합니다",
        required_error: "요약은 1300자 이하만 가능합니다"
    }).max(1300, '요약은 1300자 이하만 가능합니다').optional(),

    pinnedFlag: z
        .enum(['Y', 'N'], {
            required_error: '상단고정 여부를 선택해주세요',
        })
        .describe('상단고정 여부'),

    deleteFileIds: z.array(z.number()).optional(),

    files: z
        .array(z.union([fileInstanceSchema, storedFileSchema]))
        .min(1, '파일 목록은 비어 있을 수 없습니다')
        .default([]),

        htmlDirPath: z.union([
            z.literal(''),
            z.string().regex(/^\/[a-zA-Z0-9_-]*$/, 'HTML 패키지 경로는 영문자, 숫자, 특수문자만 입력 가능합니다')
            .max(100, 'HTML 패키지 경로는 100자 이하만 가능합니다')
        ]).optional()
});

export const DeletePublicationSchema = z.object({
    publicationId: z.number().min(1, '발간물 ID는 1 이상이어야 합니다').max(9223372036854775806, '발간물 ID는 9223372036854775806 이하만 가능합니다'),
});

export const GetPublicationSchema = z.object({
    mainSection: z.number().min(34, '발간물의 자료 구분 정보 코드값는 34,35 이어야 합니다').max(35, '발간물의 자료 구분 정보 코드값는 34,35 이어야 합니다'),

    subSection: z.number().min(37, '발간물의 자료 유형 정보 코드값는 37 ~ 39, 41 ~ 45 이어야 합니다').max(45, '발간물의 자료 유형 정보 코드값는 37, 38, 39, 41, 42, 43, 44, 45 이어야 합니다'),

    category: z.number().min(47, '발간물의 카테고리 코드값는 47 ~ 54, 56~ 57, 59 ~ 62 이어야 합니다').optional(),

    searchType: z
        .string()
        .regex(/^(|title|writer|summary)$/, '검색필터는 "title", "writer", "summary" 3 가지 경우만 가능합니다. 철자가 대소문자까지 정확히 일치해야합니다.')
        .optional(),

    keyword: z.string().max(300, '검색어는 300자 까지 가능합니다.').optional(),
});

export type CreatePublicationType = z.infer<typeof CreatePublicationSchema>;
export type UpdatePublicationType = z.infer<typeof UpdatePublicationSchema>;
export type DeletePublicationType = z.infer<typeof DeletePublicationSchema>;
export type GetPublicationType = z.infer<typeof GetPublicationSchema>;

export const CreateCmsVideoSchema = z.object({
    videoType: z.union([z.number(), z.string().min(1, '동영상 분류는 필수 선택 항목입니다').regex(/^\d+$/, '동영상 분류는 필수 선택 항목입니다')]).transform((val) => (val ? Number(val) : undefined)),

    publishedDate: z.string({
        invalid_type_error: "발행일은 필수 입력 항목입니다",
        required_error: "발행일은 필수 입력 항목입니다"
    }).optional(),

    title: z.string({
        invalid_type_error: "동영상 제목은 필수 입력 항목입니다",
        required_error: "동영상 제목은 필수 입력 항목입니다"
    }).min(1, '동영상 제목은 필수 입력 항목입니다').max(300, '동영상 제목은 1 ~ 300자 까지 가능합니다'),

    activeFlag: z.string().regex(/^[YN]$/, '사용여부는 Y 또는 N만 가능합니다'),

    url: z.string({
            invalid_type_error: "동영상 URL은 필수 입력 항목입니다",
            required_error: "동영상 URL은 필수 입력 항목입니다"
        })
        .min(1, '동영상 URL은 필수 입력 항목입니다')
        .max(300, '동영상 URL은 1 ~ 300자 까지 가능합니다')
        .regex(/^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/[a-zA-Z0-9\-_?&=]+$/, '유효한 YouTube URL을 입력하세요'),

    // pinnedFlag: z
    //     .enum(['Y', 'N'], {
    //         required_error: '상단고정 여부를 선택해주세요',
    //     })
    //     .describe('상단고정 여부'),
});

export const UpdateCmsVideoSchema = z.object({
    videoId: z.number().min(1, '비디오 ID는 1 이상이어야 합니다').max(9223372036854775806, '비디오 ID는 9223372036854775806 이하만 가능합니다'),

    videoType: z
        .union([z.number(), z.string().regex(/^\d+$/, '동영상 분류는 숫자여야 합니다')])
        .optional()
        .transform((val) => (val ? Number(val) : undefined)),

    publishedDate: z.string({
        invalid_type_error: "발행일은 필수 입력 항목입니다",
        required_error: "발행일은 필수 입력 항목입니다"
    }).optional(),

    title: z.string({
        invalid_type_error: "동영상 제목은 필수 입력 항목입니다",
        required_error: "동영상 제목은 필수 입력 항목입니다"
    }).min(1, '동영상 제목은 필수 입력 항목입니다').max(300, '동영상 제목은 1 ~ 300자 까지 가능합니다'),

    activeFlag: z.string().regex(/^[YN]$/, '사용여부는 Y 또는 N만 가능합니다'),

    url: z.string({
        invalid_type_error: "동영상 URL은 필수 입력 항목입니다",
        required_error: "동영상 URL은 필수 입력 항목입니다"
    })
        .min(1, '동영상 URL은 필수 입력 항목입니다')
        .max(300, '동영상 URL은 1 ~ 300자 까지 가능합니다')
        .regex(/^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/[a-zA-Z0-9\-_?&=]+$/, '유효한 YouTube URL을 입력하세요'),

    // pinnedFlag: z
    //     .enum(['Y', 'N'], {
    //         required_error: '상단고정 여부를 선택해주세요',
    //     })
    //     .describe('상단고정 여부'),
});

export type CreateCmsVideoType = z.infer<typeof CreateCmsVideoSchema>;
export type UpdateCmsVideoType = z.infer<typeof UpdateCmsVideoSchema>;
