// public class CreateCmsSurveyReqDTO {
//     @Schema(name = "category", description = "구분값", example = "1")
//     @NotNull(message = "구분값을 입력해주세요.")
//     @Min(value = 1, message = "구분값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "구분값은 9223372036854775807보다 클 수 없습니다.")
//     private Long category;
//     @Schema(name = "activeFlag", description = "활성여부", example = "Y")
//     @NotBlank(message = "활성여부를 입력해주세요.")
//     @Pattern(regexp = "^([YN])$", message = "활성여부는 Y 또는 N 값만 허용합니다.")
//     private String activeFlag;
//     @Schema(name = "surveyName", description = "설문명", example = "2024-12-03 설문지 제목")
//     @NotBlank(message = "설문명을 입력해주세요")
//     @Length(min = 1, max = 200, message = "설문명은 200자 이내여야 합니다.")
//     private String surveyName;
// }

// public class UpdateCmsSurveyReqDTO {
//     @Schema(name = "surveyId", description = "설문조사ID", example = "1")
//     @NotNull(message = "설문조사ID값을 입력해주세요.")
//     @Min(value = 1, message = "설문조사ID값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "설문조사ID값은 9223372036854775807보다 클 수 없습니다.")
//     private Long surveyId;
//     @Schema(name = "category", description = "구분값", example = "1")
//     @NotNull(message = "구분값을 입력해주세요.")
//     @Min(value = 1, message = "구분값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "구분값은 9223372036854775807보다 클 수 없습니다.")
//     private Long category;
//     @Schema(name = "activeFlag", description = "활성여부", example = "Y")
//     @NotBlank(message = "활성여부를 입력해주세요.")
//     @Pattern(regexp = "^([YN])$", message = "활성여부는 Y 또는 N 값만 허용합니다.")
//     private String activeFlag;
//     @Schema(name = "surveyName", description = "설문명", example = "2024-12-03 수정된 설문명")
//     @NotBlank(message = "설문명을 입력해주세요")
//     @Length(min = 1, max = 200, message = "설문명은 200자 이내여야 합니다.")
//     private String surveyName;
// }