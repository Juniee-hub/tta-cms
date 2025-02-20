// public class UpdateCmsScheduleSiteFlagReqDTO {
//     @Schema(name = "showFlagId", description = "표출여부 id", example = "1")
//     @NotNull(message = "표출여부 id는 필수값 입니다.")
//     @Min(value = 1, message = "표출여부 id는 1 이상이어야 합니다.")
//     @Min(value = 9223372036854775807L, message = "표출여부 id는 9223372036854775807 이하이어야 합니다.")
//     private Long showFlagId;

//     @Schema(name = "showFlag", description = "표출여부", example = "N")
//     @NotBlank(message = "표출여부는 필수 입력 항목입니다")
//     @Pattern(regexp = "^[YN]$", message = "표출여부는 Y 또는 N만 가능합니다")
//     private String showFlag;
// }

// public class UpdateCmsStdScheduleReqDTO {
//     @Schema(name = "stdScheduleId", description = "표준화 일정 id", example = "1")
//     @NotNull(message = "표준화 일정 id는 필수 입력값입니다")
//     @Min(value = 1, message = "표준화 일정 ID는 1 이상이어야 합니다")
//     @Max(value = 9223372036854775807L, message = "표준화 일정 ID는 9223372036854775807 이하만 가능합니다.")
//     private Long stdScheduleId;

//     @Schema(name = "potShowFlag", description = "포털 표출 여부", example = "N")
//     @NotNull(message = "포털 표출 여부는 필수 입력값입니다")
//     @Pattern(regexp = "^[YN]$", message = "포털 표출 여부는 'Y' 또는 'N'만 입력 가능합니다")
//     private String potShowFlag;
// }