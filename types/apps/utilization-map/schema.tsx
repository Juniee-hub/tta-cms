// public class CreateCmsUtilizationmapReqDTO {
//     @Schema(name = "masterCategory", description = "전략맵/로드맵, 활용맵 구분 - 코드 id", example = "1")
//     @Min(value = 1, message = "로드맵/전략맵, 활용맵 구분값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "로드맵/전략맵, 활용맵 구분값은 9223372036854775807보다 클 수 없습니다.")
//     @NotNull(message = "로드맵/전략맵, 활용맵 구분값을 입력해주세요")
//     private Long masterCategory;
//     @Schema(name = "publishedDate", description = "활용맵 발행일", example = "2024-11-07T16:34:30.388")
//     @NotNull(message = "활용맵 발행일을 입력해주세요")
//     private LocalDateTime publishedDate;
//     @Schema(name = "title", description = "활용맵 제목", example = "ICT 표준 연계 활용맵")
//     @NotBlank(message = "제목을 입력해주세요")
//     @Length(min = 1, max = 200, message = "제목은 200자 이내여야 합니다.")
//     private String title;
//     @Schema(name = "activeFlag", description = "발행여부", example = "Y")
//     @Pattern(regexp = "^([YN])$", message = "발행여부는 Y 또는 N 값만 허용합니다.")
//     private String activeFlag;
//     @Schema(name = "mainCodeId", description = "정책 코드", example = "1")
//     @Min(value = 1, message = "정책은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "정책은 9223372036854775807보다 클 수 없습니다.")
//     @NotNull(message = "정책을 입력해주세요")
//     private Long mainCodeId;
// }

// public class UpdateCmsUtilizationmapReqDTO {
//     @Schema(name = "masterId", description = "활용맵 ID", example = "2")
//     @Min(value = 1, message = "로드맵/전략맵, 활용맵 구분값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "로드맵/전략맵, 활용맵 구분값은 9223372036854775807보다 클 수 없습니다.")
//     @NotNull(message = "로드맵/전략맵, 활용맵 구분값을 입력해주세요")
//     private Long masterId;
//     @Schema(name = "publishedDate", description = "활용맵 발행일", example = "2024-11-07T16:34:30.388")
//     @NotNull(message = "활용맵 발행일을 입력해주세요")
//     private LocalDateTime publishedDate;
//     @Schema(name = "title", description = "활용맵 하위항목 제목 ex) 인공지능, 데이터, 이동통신", example = "인공지능")
//     @NotBlank(message = "제목을 입력해주세요")
//     @Length(min = 1, max = 200, message = "제목은 200자 이내여야 합니다.")
//     private String title;
//     @Schema(name = "mainCodeId", description = "정책 코드", example = "1")
//     @Min(value = 1, message = "정책은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "정책은 9223372036854775807보다 클 수 없습니다.")
//     @NotNull(message = "정책을 입력해주세요")
//     private Long mainCodeId;
//     @Schema(name = "activeFlag", description = "발행여부", example = "Y")
//     @Pattern(regexp = "^([YN])$", message = "발행여부는 Y 또는 N 값만 허용합니다.")
//     private String activeFlag;
// }