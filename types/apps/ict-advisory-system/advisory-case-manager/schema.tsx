// public class UpdateCmsModelDisplayOrderUnitReqDTO {
//     @Schema(name = "modelId", description = "변경된 모델 ID 값", example = "1")
//     @NotNull(message = "모델 ID값을 입력해주세요")
//     @Min(value = 1, message = "모델 ID값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "모델 ID값은 9223372036854775807보다 클 수 없습니다.")
//     Long modelId;
//     @Schema(name = "displayOrder", description = "변경된 순서값", example = "2")
//     @NotNull(message = "순서값을 입력해주세요")
//     @Min(value = 1, message = "순서값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "순서값은 9223372036854775807보다 클 수 없습니다.")
//     Long displayOrder;
// }