// public class UpdateCmsRoadmapReqDTO {
//     @Schema(name = "masterId", description = "로드맵 ID", example = "1")
//     @Min(value = 1, message = "로드맵 ID 값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "로드맵 ID 값은 9223372036854775807보다 클 수 없습니다.")
//     @NotNull(message = "로드맵 ID 값은 필수값 입니다.")
//     private Long masterId;
//     @Schema(name = "publishedDate", description = "로드맵 발행일", example = "2024-11-07T16:34:30.388")
//     @NotNull(message = "로드맵 발행일은 필수값 입니다.")
//     private LocalDateTime publishedDate;
//     @Schema(name = "mainCodeId", description = "정책 코드", example = "189")
//     @Min(value = 1, message = "정책 코드값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "정책 코드값은 9223372036854775807보다 클 수 없습니다.")
//     @NotNull(message = "정책 코드 값은 필수값 입니다.")
//     private Long mainCodeId;
//     @Schema(name = "activeFlag", description = "발행여부", example = "Y")
//     @NotBlank(message = "발행여부를 입력해주세요")
//     @Pattern(regexp = "^([YN])$", message = "발행여부는 Y 또는 N 값만 허용합니다.")
//     private String activeFlag;
//     @Schema(name = "fileDeleteFlag", description = "파일삭제 여부", example = "Y")
//     @NotBlank(message = "파일삭제 여부를 입력해주세요")
//     @Pattern(regexp = "^([YN])$", message = "파일삭제 여부는 Y 또는 N 값만 허용합니다.")
//     private String fileDeleteFlag;
// }

// public class CreateCmsRoadmapReqDTO {
//     @Schema(name = "masterCategory", description = "전략맵/로드맵, 활용맵 구분 - 코드 id", example = "1")
//     @Min(value = 1, message = "(로드맵/전략맵, 활용맵)구분값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "(로드맵/전략맵, 활용맵)구분값은 9223372036854775807보다 클 수 없습니다.")
//     @NotNull(message = "(로드맵/전략맵, 활용맵)구분값은 필수값 입니다.")
//     private Long masterCategory;
//     @Schema(name = "publishedDate", description = "로드맵 발행일", example = "2024-11-07T16:34:30.388")
//     @NotNull(message = "로드맵/전략맵 발행일은 필수값 입니다.")
//     private LocalDateTime publishedDate;
//     @Schema(name = "activeFlag", description = "발행여부", example = "Y")
//     @NotBlank(message = "발행여부를 입력해주세요")
//     @Pattern(regexp = "^([YN])$", message = "발행여부는 Y 또는 N 값만 허용합니다.")
//     private String activeFlag;
//     @Schema(name = "mainCodeId", description = "정책 코드", example = "1")
//     @Min(value = 1, message = "정책값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "정책값은 9223372036854775807보다 클 수 없습니다.")
//     @NotNull(message = "정책은 필수값 입니다.")
//     private Long mainCodeId;
// }