import { z } from 'zod';

export const DetailEmployeeAccessSchema = z.object({
    loginId: z.string().min(1, { message: '관리자 로그인 ID는 필수 입력 항목입니다' }).max(100, { message: '관리자 로그인 ID는 1 ~ 100자 까지 가능합니다' }),

    username: z.string().min(1, { message: '사용자 이름은 필수 입력 항목입니다' }).max(50, { message: '사용자 이름은 최대 50자까지 가능합니다' }),

    department: z.string().min(1, { message: '최소한 하나의 부서를 선택해야 합니다' }),
});

export type DetailEmployeeAccessType = z.infer<typeof DetailEmployeeAccessSchema>;
