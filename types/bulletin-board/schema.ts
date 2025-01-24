import { z } from 'zod';
import { getOracleLength } from '@/utils/string';

// Oracle DB 바이트 길이를 체크하는 커스텀 validator
const oracleMaxLength = (max: number) => (value: string) => {
    const byteLength = getOracleLength(value);
    return byteLength <= max || `최대 ${max/3}자까지 입력 가능합니다`;
};

//#region 등록 - 공지사항
export const AnnouncementFormSchema = z.object({
    // registDate: z.string().min(1, { message: '등록일을 선택해주세요' }).metadata({ label: '등록일' }),
     
    title: z.string()
        .min(1, { message: '제목을 입력해주세요' })
        .max(100, { message: '제목은 최대 100자까지 입력 가능합니다' })
        .refine(oracleMaxLength(300), { message: '제목은 최대 100자까지 입력 가능합니다' })
        .describe('제목'),

    potShowFlag: z.enum(['Y', 'N'], {
        required_error: '표출여부를 선택해주세요',
    }).describe('표출여부'),

    content: z.string()
        .min(1, { message: '내용을 입력해주세요' })
        .max(2000, { message: '내용은 최대 2000자까지 입력 가능합니다' })
        .refine(oracleMaxLength(6000), { message: '내용은 최대 2000자까지 입력 가능합니다' })
        .describe('내용'),

    files: z.preprocess(
        (val) => {
            if (val instanceof FileList) {
                return Array.from(val).map(file => ({
                    fileName: file.name,
                    fileSize: file.size
                }));
            }
            return val;
        },
        z.array(
            z.object({
                fileName: z.string(),
                fileSize: z.number().optional(),
                fileId: z.string().optional()
            })
        ).max(1, { message: '파일은 1개만 첨부 가능합니다' })
        // .min(1,{message: '파일을 첨부해주세요'})
        .optional()
    )
    .describe('첨부파일')
});
//#endregion

//#region 등록 - FAQ
export const FaqFormSchema = z.object({
    faqClass: z.string()
    .min(1, { message: '구분을 선택해주세요' })
    .describe('구분'),

    title:z.string()
    .min(1, { message: '제목을 입력해주세요' })
    .max(100, { message: '제목은 최대 100자까지 입력 가능합니다' })
    .refine(oracleMaxLength(300), { message: '제목은 최대 100자까지 입력 가능합니다' })
    .describe('제목'),

    question: z.string()
    .min(1, { message: '내용을 입력해주세요' })
    .max(2000, { message: '내용은 최대 2000자까지 입력 가능합니다' })
    .refine(oracleMaxLength(6000), { message: '내용은 최대 2000자까지 입력 가능합니다' })
    .describe('내용'),

    answer: z.string()
    .min(1, { message: '내용을 입력해주세요' })
    .max(2000, { message: '내용은 최대 2000자까지 입력 가능합니다' })
    .refine(oracleMaxLength(6000), { message: '내용은 최대 2000자까지 입력 가능합니다' })
    .describe('내용'),

   
});
//#endregion

export type AnnouncementFormType = z.infer<typeof AnnouncementFormSchema>; 
export type FaqFormType = z.infer<typeof FaqFormSchema>; 