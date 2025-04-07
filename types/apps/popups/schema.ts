import { z } from 'zod';

export const CreatePopupSchema = z.object({
    title: z.string().min(1, '제목은 필수 입력 항목입니다').max(300, '제목은 1 ~ 300자 이하만 가능합니다'),

    displayOrder: z.preprocess(
        (val) => {
            const num = Number(val);
            return isNaN(num) ? undefined : num;
        },
        z.number({
            invalid_type_error: "숫자만 입력 가능합니다",
            required_error: "표출 순서는 필수 입력 항목입니다"
        })
        .min(1, "표출 순서는 1 이상만 가능합니다")
        .max(9223372036854775806, "표출 순서는 9223372036854775806 이하만 가능합니다")
    ),
    
    startDate: z.preprocess(
        (val) => {
            return val !== '' ? val : undefined;
        },
        z.string({
            invalid_type_error: "시작일은 필수 입력 항목입니다",
            required_error: "시작일은 필수 입력 항목입니다"
        })
        .regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)\.\d{3}Z$/, '시작일 형식이 올바르지 않습니다')
    ),

    endDate: z.preprocess(
        (val) => {
            return val !== '' ? val : undefined;
        },
        z.string({
            invalid_type_error: "종료일은 필수 입력 항목입니다",
            required_error: "종료일은 필수 입력 항목입니다"
        })
        .regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)\.\d{3}Z$/, '시작일 형식이 올바르지 않습니다')
    ),

    activeFlag: z
        .string()
        .min(1, '표출 여부는 필수 입력 항목입니다')
        .regex(/^[YN]$/, '표출 여부는 Y 또는 N만 가능합니다'),

    notAgainFlag: z
        .string()
        .min(1, '사용여부는 필수 입력 항목입니다')
        .regex(/^[YN]$/, '사용여부는 Y 또는 N만 가능합니다'),

    url: z.string({
        invalid_type_error: "팝업 URL은 필수 입력 항목입니다",
        required_error: "팝업 URL은 필수 입력 항목입니다"
    })
        .min(1, "팝업 URL은 필수 입력 항목입니다")
        .max(2000, "팝업 URL은 1 ~ 2000자 까지 가능합니다")
        .regex(/^(https?:\/\/)?((([a-zA-Z0-9\-]+\.)+[a-zA-Z]{2,})|localhost|((\d{1,3}\.){3}\d{1,3}))(\:\d{1,5})?(\/[^\s]*)?$/, "팝업 URL은 올바른 형식이어야 합니다"),

    file: z.custom<File>((val) => {
        console.log('val', val);
        return (val !== null && val !== undefined && val !== '' && val instanceof File) || (val instanceof FileList && val.length > 0 && val[0] instanceof File);
    }, '이미지는 필수 입력 항목입니다'),
});

export const UpdatePopupSchema = z.object({
    popupId: z.number().min(1, '팝업 ID는 1 이상이어야 합니다').max(9223372036854775806, '팝업 ID는 9223372036854775806 이하만 가능합니다'),

    displayOrder: z.preprocess(
        (val) => {
            const num = Number(val);
            return isNaN(num) ? undefined : num;
        },
        z.number({
            invalid_type_error: "숫자만 입력 가능합니다",
            required_error: "표출 순서는 필수 입력 항목입니다"
        })
            .min(1, "표출 순서는 1 이상만 가능합니다")
            .max(9223372036854775806, "표출 순서는 9223372036854775806 이하만 가능합니다")
    ),

    title: z.string().min(1, '제목은 필수 입력 항목입니다').max(300, '제목은 1 ~ 300자 이하만 가능합니다'),
    
    startDate: z.preprocess(
        (val) => {
            return val !== '' ? val : undefined;
        },
        z.string({
            invalid_type_error: "시작일은 필수 입력 항목입니다",
            required_error: "시작일은 필수 입력 항목입니다"
        })
        .regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)\.\d{3}Z$/, '시작일 형식이 올바르지 않습니다')
    ),

    endDate: z.preprocess(
        (val) => {
            return val !== '' ? val : undefined;
        },
        z.string({
            invalid_type_error: "종료일은 필수 입력 항목입니다",
            required_error: "종료일은 필수 입력 항목입니다"
        })
        .regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)\.\d{3}Z$/, '시작일 형식이 올바르지 않습니다')
    ),

    activeFlag: z
        .string()
        .min(1, '사용여부는 필수 입력 항목입니다')
        .regex(/^[YN]$/, '사용여부는 Y 또는 N만 가능합니다'),

    notAgainFlag: z
        .string()
        .min(1, '사용여부는 필수 입력 항목입니다')
        .regex(/^[YN]$/, '사용여부는 Y 또는 N만 가능합니다'),

    url: z.string({
        invalid_type_error: "팝업 URL은 필수 입력 항목입니다",
        required_error: "팝업 URL은 필수 입력 항목입니다"
    })
        .min(1, "팝업 URL은 필수 입력 항목입니다")
        .max(2000, "팝업 URL은 1 ~ 2000자 까지 가능합니다")
        .regex(/^(https?:\/\/)?((([a-zA-Z0-9\-]+\.)+[a-zA-Z]{2,})|localhost|((\d{1,3}\.){3}\d{1,3}))(\:\d{1,5})?(\/[^\s]*)?$/, "팝업 URL은 올바른 형식이어야 합니다"),

    file: z.custom<File | string>((val) => {
        return val !== null && val !== undefined;
    }, '이미지는 필수 입력 항목입니다'),

    deleteFileIds: z.array(z.number().int().positive()).optional(),
});

export type CreatePopupType = z.infer<typeof CreatePopupSchema>;
export type UpdatePopupType = z.infer<typeof UpdatePopupSchema>;
