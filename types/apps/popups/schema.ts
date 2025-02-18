import { z } from 'zod';

export const CreatePopupSchema = z.object({
    siteCodeId: z.number()
        .min(2, "사이트 코드는 2만 가능합니다")
        .max(2, "사이트 코드는 2만 가능합니다"),
    
    title: z.string()
        .min(1, "제목은 필수 입력 항목입니다")
        .max(300, "제목은 1 ~ 300자 이하만 가능합니다"),
    
    content: z.string()
        .min(1, "내용은 필수 입력 항목입니다"),
    
    startDate: z.string()
        .min(1, "시작일은 필수 입력 항목입니다")
        .regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, "시작일 형식이 올바르지 않습니다"),
    
    endDate: z.string()
        .min(1, "종료일은 필수 입력 항목입니다")
        .regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, "종료일 형식이 올바르지 않습니다"),
    
    width: z.number()
        .min(1, "너비는 1 이상만 가능합니다")
        .max(9999, "너비는 9999 이하만 가능합니다"),
    
    height: z.number()
        .min(1, "높이는 1 이상만 가능합니다")
        .max(9999, "높이는 9999 이하만 가능합니다"),
    
    positionX: z.number()
        .min(0, "X좌표는 0 이상만 가능합니다")
        .max(9999, "X좌표는 9999 이하만 가능합니다"),
    
    positionY: z.number()
        .min(0, "Y좌표는 0 이상만 가능합니다")
        .max(9999, "Y좌표는 9999 이하만 가능합니다"),
    
    activeFlag: z.string()
        .min(1, "사용여부는 필수 입력 항목입니다")
        .regex(/^[YN]$/, "사용여부는 Y 또는 N만 가능합니다")
});

export const UpdatePopupSchema = z.object({
    popupId: z.number()
        .min(1, "팝업 ID는 1 이상이어야 합니다")
        .max(9223372036854775806, "팝업 ID는 9223372036854775806 이하만 가능합니다"),
    
    title: z.string()
        .min(1, "제목은 필수 입력 항목입니다")
        .max(300, "제목은 1 ~ 300자 이하만 가능합니다"),
    
    content: z.string()
        .min(1, "내용은 필수 입력 항목입니다"),
    
    startDate: z.string()
        .min(1, "시작일은 필수 입력 항목입니다")
        .regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, "시작일 형식이 올바르지 않습니다"),
    
    endDate: z.string()
        .min(1, "종료일은 필수 입력 항목입니다")
        .regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, "종료일 형식이 올바르지 않습니다"),
    
    width: z.number()
        .min(1, "너비는 1 이상만 가능합니다")
        .max(9999, "너비는 9999 이하만 가능합니다"),
    
    height: z.number()
        .min(1, "높이는 1 이상만 가능합니다")
        .max(9999, "높이는 9999 이하만 가능합니다"),
    
    positionX: z.number()
        .min(0, "X좌표는 0 이상만 가능합니다")
        .max(9999, "X좌표는 9999 이하만 가능합니다"),
    
    positionY: z.number()
        .min(0, "Y좌표는 0 이상만 가능합니다")
        .max(9999, "Y좌표는 9999 이하만 가능합니다"),
    
    activeFlag: z.string()
        .min(1, "사용여부는 필수 입력 항목입니다")
        .regex(/^[YN]$/, "사용여부는 Y 또는 N만 가능합니다")
});

export type CreatePopupType = z.infer<typeof CreatePopupSchema>;
export type UpdatePopupType = z.infer<typeof UpdatePopupSchema>; 