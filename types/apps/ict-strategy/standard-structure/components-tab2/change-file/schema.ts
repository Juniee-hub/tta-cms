import { z } from "zod";

export const CsvFileSchema = z.object({
    modelId: z.number()
        .min(1, "모델 ID값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "모델 ID값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "모델 ID값을 입력해주세요." }),
});


// Type for UpdateEntryReqDTO
export type CsvFileType = z.infer<typeof CsvFileSchema>;
