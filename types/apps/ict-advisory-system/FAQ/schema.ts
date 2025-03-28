import { z } from 'zod';

// FAQ 생성 요청 스키마
export const CreateCmsFaqSchema = z.object({
    title: z.string()
        .min(1, '제목은 필수 입력값입니다')
        .max(300, '제목은 300자를 초과할 수 없습니다.'),
    
    content: z.string()
        .min(1, '배너 제목은 필수 입력값입니다'),
});

// FAQ 수정 요청 스키마
export const UpdateCmsFaqSchema = z.object({
    boardId: z.number()
        .min(1, '알림마당ID값은 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '알림마당ID값은 9223372036854775807보다 클 수 없습니다.'),
    
    title: z.string()
        .min(1, '제목은 필수 입력값입니다')
        .max(300, '제목은 300자를 초과할 수 없습니다.'),
    
    content: z.string()
        .min(1, '내용은 필수 입력값입니다'),
});

export type CreateCmsFaqRequestDTO = z.infer<typeof CreateCmsFaqSchema>;
export type UpdateCmsFaqRequestDTO = z.infer<typeof UpdateCmsFaqSchema>;
