// public class CreateCmsRoadmapDetailReqDTO {
//     @Schema(name = "title", description = "로드맵 하위항목 제목 ex) 인공지능, 데이터, 이동통신", example = "인공지능")
//     @Length(min = 1, max = 200, message = "제목은 200자 이내여야 합니다.")
//     @NotBlank(message = "제목을 입력하세요.")
//     private String title;
//     @Schema(name = "subCodeId", description = "로드맵 하위항목 카테고리 코드 id ex) 전략보고서 코드 id", example = "11")
//     @Min(value = 1, message = "카테고리값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "카테고리값은 9223372036854775807보다 클 수 없습니다.")
//     @NotNull(message = "카테고리는 필수값 입니다.")
//     private Long subCodeId;
//     @Schema(name = "writer", description = "로드맵 하위항목 저자", example = "TTA")
//     @Length(min = 1, max = 200, message = "저자는 200자 이내여야 합니다.")
//     @NotBlank(message = "저자를 입력하세요.")
//     private String writer;
//     @Schema(name = "department", description = "로드맵 하위항목 소속", example = "표준기획단")
//     @NotBlank(message = "소속을 입력하세요.")
//     @Length(min = 1, max = 200, message = "소속은 200자 이내여야 합니다.")
//     private String department;
//     @Schema(name = "masterId", description = "로드맵 ID", example = "2")
//     @Min(value = 1, message = "로드맵 ID값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "로드맵 ID값은 9223372036854775807보다 클 수 없습니다.")
//     @NotNull(message = "로드맵 ID값을 입력하세요")
//     private Long masterId;
// }

// public class UpdateCmsRoadmapDetailReqDTO {
//     @Schema(name = "detailId", description = "로드맵 하위 ID", example = "1")
//     @Min(value = 1, message = "로드맵 하위 ID는 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "로드맵 하위 ID는 9223372036854775807보다 클 수 없습니다.")
//     @NotNull(message = "로드맵 하위 ID값을 입력하세요")
//     private Long detailId;
//     @Schema(name = "title", description = "로드맵 하위항목 제목 ex) 인공지능, 데이터, 이동통신", example = "인공지능")
//     @NotBlank(message = "제목을 입력하세요")
//     @Length(min = 1, max = 200, message = "제목은 200자 이내여야 합니다.")
//     private String title;
//     @Schema(name = "subCodeId", description = "로드맵 하위항목 카테고리 코드 id ex) 전략보고서 코드 id", example = "11")
//     @Min(value = 1, message = "카테고리는 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "카테고리는 9223372036854775807보다 클 수 없습니다.")
//     @NotNull(message = "카테고리를 입력하세요")
//     private Long subCodeId;
//     @Schema(name = "writer", description = "로드맵 하위항목 작성자", example = "TTA")
//     @NotBlank(message = "저자를 입력하세요")
//     @Length(min = 1, max = 200, message = "저자는 200자 이내여야 합니다.")
//     private String writer;
//     @Schema(name = "department", description = "로드맵 하위항목 소속", example = "표준기획단")
//     @NotBlank(message = "소속을 입력하세요")
//     @Length(min = 1, max = 200, message = "소속은 200자 이내여야 합니다.")
//     private String department;
// }