// public class CreateModelDataReqDTO {
//     @Schema(name = "techDivId", description = "기술분야 ID", example = "1")
//     @Min(value = 1, message = "기술분야값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "기술분야값은 9223372036854775807보다 클 수 없습니다.")
//     @NotNull(message = "기술분야를 입력해주세요.")
//     private Long techDivId;
//     @Schema(name = "color", description = "색상", example = "FFFFFF")
//     @NotBlank(message = "색상을 입력해주세요")
//     @Length(min = 1, max = 200, message = "색상은 200자 이내여야 합니다")
//     private String color;
//     @Schema(name = "activeFlag", description = "활성화 여부", example = "Y")
//     @NotBlank(message = "활성화 여부를 입력해주세요")
//     @Pattern(regexp = "^([YN])$", message = "활성화 여부는 Y 또는 N 값만 허용합니다.")
//     private String activeFlag;
// }

// public class UpdateViewModelReqDTO {
//     @Schema(name = "codeId", description = "데이터 시각화 형태 코드값", example = "152")
//     @NotNull(message = "데이터 시각화 형태 코드값을 입력해주세요.")
//     @Min(value = 1, message = "데이터 형태 코드값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "데이터 시각화 형태 코드값은 9223372036854775807보다 클 수 없습니다.")
//     private Long codeId;
//     @Schema(name = "flag", description = "활성화여부 값", example = "Y")
//     @NotBlank(message = "활성화 여부값을 입력해주세요")
//     @Pattern(regexp = "^([YN])$", message = "활성화여부 Y 또는 N 값만 허용합니다.")
//     private String flag;
// }

// public class UpdateCmsModelIconImgReqDTO {
//     @Schema(name = "modelId", description = "아이콘 등록할 모델 ID값", example = "1")
//     @NotNull(message = "모델 ID값을 입력해주세요")
//     @Min(value = 1, message = "모델 ID값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "모델 ID값은 9223372036854775807보다 클 수 없습니다.")
//     private Long modelId;
// }

// public class CmsUpdateModelColorReqDTO {
//     @Schema(name = "modelId", description = "모델 ID", example = "1")
//     @NotNull(message = "모델 ID값을 입력해주세요")
//     @Min(value = 1, message = "모델 ID값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "모델 ID값은 9223372036854775807보다 클 수 없습니다.")
//     private Long modelId;
//     @Schema(name = "color", description = "색상", example = "444444")
//     @NotBlank(message = "색상을 입력해주세요")
//     @Length(min = 1, max = 200, message = "색상은 200자 이내여야 합니다.")
//     private String color;
// }

// public class CmsUpdateModelActiveFlagReqDTO {
//     @Schema(name = "modelId", description = "모델 ID", example = "1")
//     @NotNull(message = "모델 ID값을 입력해주세요")
//     @Min(value = 1, message = "모델 ID값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "모델 ID값은 9223372036854775807보다 클 수 없습니다.")
//     private Long modelId;
//     @Schema(name = "activeFlag", description = "활성화 여부", example = "Y")
//     @NotBlank(message = "활성화 여부를 입력해주세요.")
//     @Pattern(regexp = "^([YN])$", message = "활성화여부는 Y 또는 N 값만 허용합니다.")
//     private String activeFlag;
// }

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