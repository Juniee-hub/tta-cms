import { z } from 'zod';
import { getOracleLength } from '@/utils/string';

// Oracle DB 바이트 길이를 체크하는 커스텀 validator
const oracleMaxLength = (max: number) => (value: string) => {
    const byteLength = getOracleLength(value);
    return byteLength <= max || `최대 ${max}자까지 입력 가능합니다`;
};

const FileTypeSchema = z.object({
    file: z.custom<File>(),
    fileId: z.string().optional(),
    fileName: z.string().optional(),
    fileSize: z.number().optional(),
});

const fileInstanceSchema = z.custom<File>((val) => val instanceof File, { message: '유효한 파일이 아닙니다' });

// Define a schema for stored file objects (existing files with fileId and fileName)
const storedFileSchema = z.object({
    fileId: z.number().positive('fileId는 필수 입력 항목입니다.'),
    fileName: z.string().min(1, 'fileName는 필수 입력 항목입니다.'),
});

//#region 등록 - 공지사항
export const AnnouncementFormSchema = z.object({
    // registDate: z.string().min(1, { message: '등록일을 선택해주세요' }).metadata({ label: '등록일' }),

    title: z
        .string({
            required_error: '제목을 입력해주세요',
        })
        .min(1, { message: '제목을 입력해주세요' })
        .max(300, { message: '제목은 최대 300자까지 입력 가능합니다' })
        .refine(oracleMaxLength(300), { message: '제목은 최대 300자까지 입력 가능합니다' })
        .describe('제목'),

    potShowFlag: z
        .enum(['Y', 'N'], {
            required_error: '표출 여부를 선택해주세요',
        })
        .describe('표출 여부'),

    pinnedFlag: z
        .enum(['Y', 'N'], {
            required_error: '상단고정 여부를 선택해주세요',
        })
        .describe('상단고정 여부'),

    content: z
        .string({
            required_error: '내용을 입력해주세요',
        })
        .min(1, { message: '내용을 입력해주세요' })
        .describe('내용'),

    files: z.array(fileInstanceSchema).min(0, '파일 목록은 비어 있을 수 없습니다').default([]),
});
//#endregion

//#region 수정 - 공지사항
export const AnnouncementUpdateFormSchema = z.object({
    // boardId: z.number().describe('boardId'),
    // siteCodeId: z.number().describe('siteCodeId'),
    title: z
        .string({
            required_error: '제목을 입력해주세요',
        })
        .min(1, { message: '제목을 입력해주세요' })
        .max(300, { message: '제목은 최대 300자까지 입력 가능합니다' })
        .refine(oracleMaxLength(300), { message: '제목은 최대 300자까지 입력 가능합니다' })
        .describe('제목'),
    // createdDate: z.string().describe('등록일'),
    // updatedDate: z.string().describe('수정일'),
    // creator: z.string().describe('작성자'),
    // creatorNm: z.string().describe('작성자명'),

    potShowFlag: z
        .enum(['Y', 'N'], {
            required_error: '표출 여부를 선택해주세요',
        })
        .describe('표출 여부'),

    pinnedFlag: z
        .enum(['Y', 'N'], {
            required_error: '상단고정 여부를 선택해주세요',
        })
        .describe('상단고정 여부'),

    content: z
        .string({
            required_error: '내용을 입력해주세요',
        })
        .min(1, { message: '내용을 입력해주세요' })
        .describe('내용'),
    files: z
        .array(z.union([fileInstanceSchema, storedFileSchema]))
        .min(0, '파일 목록은 비어 있을 수 없습니다')
        .default([]),

    deleteFileId: z.string().optional().describe('삭제할 파일 ID'),
});
//#endregion

//#region 등록 - FAQ
export const FaqFormSchema = z.object({
    faqClass: z.number({ required_error: '구분을 선택해주세요' }).min(1, { message: '구분을 선택해주세요' }).describe('faqClass'),

    title: z
        .string({
            required_error: '질문은 필수 입력 항목입니다.',
        })
        .min(1, { message: '질문은 필수 입력 항목입니다.' })
        .max(300, { message: '질문은 300자 이하만 가능합니다' })
        .refine(oracleMaxLength(300), { message: '질문은 300자 이하만 가능합니다' })
        .describe('Q 내용'),

    question: z
        .string({
            required_error: '질문은 필수 입력 항목입니다.',
        })
        .min(1, { message: '질문은 필수 입력 항목입니다.' })
        .describe('Q 내용'),

    answer: z
        .string({
            required_error: '답변은 필수 입력 항목입니다.',
        })
        .min(1, { message: '답변은 필수 입력 항목입니다.' })
        .max(1300, { message: 'FAQ 답변 내용은 1300자 이하만 가능합니다' })
        .refine(oracleMaxLength(1300), { message: 'FAQ 답변 내용은 1300자 이하만 가능합니다' })
        .describe('A 내용'),

    pinnedFlag: z
        .enum(['Y', 'N'], {
            required_error: '상단고정 여부를 선택해주세요',
        })
        .describe('상단고정 여부'),
});

//#endregion

//#region 수정 - FAQ
export const FaqUpdateFormSchema = z.object({
    boardId: z.number().describe('boardId').optional(),
    title: z
        .string({
            required_error: '제목을 입력해주세요',
        })
        .min(1, { message: '질문은 필수 입력 항목입니다.' })
        .max(300, { message: '질문은 300자 이하만 가능합니다' })
        .refine(oracleMaxLength(300), { message: '질문은 300자 이하만 가능합니다' })
        .describe('제목'),
    createdDate: z.string().describe('등록일').optional(),
    updatedDate: z.string().describe('수정일').optional(),
    creator: z.string().describe('작성자 ID').optional(),
    creatorNm: z.string().describe('작성자명').optional(),
    faqClass: z.number({ required_error: '구분을 선택해주세요' }).min(1, { message: '구분을 선택해주세요' }).describe('faqClass'),
    question: z.string().min(1, { message: '질문은 필수 입력 항목입니다.' }).describe('Q 내용'),

    answer: z
        .string({
            required_error: '답변은 필수 입력 항목입니다.',
        })
        .min(1, { message: '답변은 필수 입력 항목입니다.' })
        .max(1300, { message: 'FAQ 답변 내용은 1300자 이하만 가능합니다' })
        .refine(oracleMaxLength(1300), { message: 'FAQ 답변 내용은 1300자 이하만 가능합니다' })
        .describe('A 내용'),
    answerId: z.number().describe('answerId').optional(),

    pinnedFlag: z
        .enum(['Y', 'N'], {
            required_error: '상단고정 여부를 선택해주세요',
        })
        .describe('상단고정 여부'),
    // answerId: z.number()
    //     .min(1, { message: 'answerId는 1 이상이어야 합니다' })
    //     .max(9223372036854775807, { message: 'answerId는 9223372036854775807 이하만 가능합니다.' })
    //     .describe('수정할 faq 의 answerId'),
});
//#endregion

//#region 수정 - QNA
export const QnaCreateFormSchema = z.object({
    answer: z
        .string({
            required_error: 'Q&A 답변 내용을 입력해주세요.',
        })
        .min(1, { message: 'Q&A 답변 내용을 입력해주세요.' })
        .max(1300, { message: 'Q&A 답변 내용은 1300자 이하만 가능합니다' })
        .refine(oracleMaxLength(1300), { message: 'Q&A 답변 내용은 1300자 이하만 가능합니다' })
        .describe('A 내용'),
});
//#endregion

//#region 수정 - QNA
export const QnaUpdateFormSchema = z.object({
    answer: z
        .string({
            required_error: 'Q&A 답변 내용을 입력해주세요.',
        })
        .min(1, { message: 'Q&A 답변 내용을 입력해주세요.' })
        .max(1300, { message: 'Q&A 답변 내용은 1300자 이하만 가능합니다' })
        .refine(oracleMaxLength(1300), { message: 'Q&A 답변 내용은 1300자 이하만 가능합니다' })
        .describe('A 내용'),
});
//#endregion

//#region 등록 - 자료실
export const DataRoomFormSchema = z.object({
    title: z
        .string({
            required_error: '제목을 입력해주세요',
        })
        .min(1, { message: '제목을 입력해주세요' })
        .max(300, { message: '제목은 최대 300자까지 입력 가능합니다' })
        .refine(oracleMaxLength(300), { message: '제목은 최대 300자까지 입력 가능합니다' })
        .describe('제목'),

    content: z
        .string({
            required_error: '내용을 입력해주세요',
        })
        .min(1, { message: '내용을 입력해주세요' })
        .describe('내용'),

    files: z.array(fileInstanceSchema).min(1, '파일 목록은 비어 있을 수 없습니다').default([]),

    pinnedFlag: z
        .enum(['Y', 'N'], {
            required_error: '상단고정 여부를 선택해주세요',
        })
        .describe('상단고정 여부'),
});
//#endregion

//#region 수정 - 자료실
export const DataRoomUpdateFormSchema = z.object({
    // boardId: z.number().describe('boardId'),
    title: z
        .string({
            required_error: '제목을 입력해주세요',
        })
        .min(1, { message: '제목을 입력해주세요' })
        .max(300, { message: '제목은 최대 300자까지 입력 가능합니다' })
        .refine(oracleMaxLength(300), { message: '제목은 최대 300자까지 입력 가능합니다' })
        .describe('제목'),

    content: z
        .string({
            required_error: '내용을 입력해주세요',
        })
        .min(1, { message: '내용을 입력해주세요' })
        .describe('내용'),

    files: z
        .array(z.union([fileInstanceSchema, storedFileSchema]))
        .min(1, '파일 목록은 비어 있을 수 없습니다')
        .default([]),
    deleteFileId: z.string().optional().describe('삭제할 파일 ID'),

    pinnedFlag: z
        .enum(['Y', 'N'], {
            required_error: '상단고정 여부를 선택해주세요',
        })
        .describe('상단고정 여부'),
});
//#endregion

export type FileType = z.infer<typeof FileTypeSchema>;
export type AnnouncementFormType = z.infer<typeof AnnouncementFormSchema>;
export type AnnouncementUpdateFormType = z.infer<typeof AnnouncementUpdateFormSchema>;
export type FaqFormType = z.infer<typeof FaqFormSchema>;
export type FaqUpdateFormType = z.infer<typeof FaqUpdateFormSchema>;
export type QnaCreateFormType = z.infer<typeof QnaCreateFormSchema>;
export type QnaUpdateFormType = z.infer<typeof QnaUpdateFormSchema>;
export type DataRoomFormType = z.infer<typeof DataRoomFormSchema>;
export type DataRoomUpdateFormType = z.infer<typeof DataRoomUpdateFormSchema>;
