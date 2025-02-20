// public class CsvFileReqDTO {
//     @Schema(name = "modelId", description = "모델 ID", example = "1")
//     @NotNull(message = "모델 ID값을 입력해주세요")
//     @Min(value = 1, message = "모델 ID값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "모델 ID값은 9223372036854775807보다 클 수 없습니다.")
//     private Long modelId;
// }

// public class UpdateEntryReqDTO {
//     @Schema(name = "entryId", description = "표준고유ID", example = "1")
//     @NotNull(message = "엔트리ID 값을 입력해주세요")
//     @Min(value = 1, message = "엔트리ID 값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "엔트리ID 값은 9223372036854775807보다 클 수 없습니다.")
//     private Long entryId;
//     @Schema(name = "stdOrg1", description = "표준화기구1", example = "표준화 기구명")
//     @Length(min = 1, max = 200, message = "표준화기구1은 200자 이내여야 합니다.")
//     private String stdOrg1;
//     @Schema(name = "stdOrg2", description = "표준화기구2", example = "표준화 기구명")
//     @Length(min = 1, max = 200, message = "표준화기구2은 200자 이내여야 합니다.")
//     private String stdOrg2;
//     @Schema(name = "stdOrg3", description = "표준화기구3", example = "표준화 기구명")
//     @Length(min = 1, max = 200, message = "표준화기구3은 200자 이내여야 합니다.")
//     private String stdOrg3;
//     @Schema(name = "stdNum", description = "표준번호", example = "STD123")
//     @NotNull(message = "표준번호를 입력해주세요")
//     @Length(min = 1, max = 200, message = "표준번호는 200자 이내여야 합니다.")
//     private String stdNum;
//     @Schema(name = "stdName", description = "표준명", example = "표준명 예시")
//     @NotNull(message = "표준명을 입력해주세요")
//     @Length(min = 1, max = 200, message = "표준명은 200자 이내여야 합니다.")
//     private String stdName;
//     @Schema(name = "stdDesc", description = "주요내용", example = "표준의 주요 내용입니다.")
//     @NotNull(message = "주요내용을 입력해주세요")
//     @Length(min = 1, max = 1200, message = "주요내용은 1200자 이내여야 합니다.")
//     private String stdDesc;
//     @Schema(name = "url", description = "URL", example = "http://example.com")
//     @Length(min = 1, max = 200, message = "url은 200자 이내여야 합니다.")
//     private String url;
//     @Schema(name = "acceptedYear", description = "채택년도", example = "2024")
//     @Length(min = 1, max = 200, message = "채택연도는 200자 이내여야 합니다.")
//     private String acceptedYear;
//     @Schema(name = "fusionService", description = "융합서비스", example = "1")
//     @Min(value = 1, message = "융합서비스값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "융합서비스값 9223372036854775807보다 클 수 없습니다.")
//     private Long fusionService;
// }

// public class UpdateLevelEntryDisplayOrderUnitReqDTO {
//     @Schema(name = "entryId", description = "변경된 모델 ID 값", example = "1")
//     @NotNull(message = "엔트리ID 값을 입력해주세요")
//     @Min(value = 1, message = "엔트리ID 값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "엔트리ID 값은 9223372036854775807보다 클 수 없습니다.")
//     Long entryId;
//     @Schema(name = "displayOrder", description = "변경된 displayOrder 값", example = "2")
//     @NotNull(message = "표출순서값을 입력해주세요")
//     @Min(value = 1, message = "표출순서값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "표출순서값은 9223372036854775807보다 클 수 없습니다.")
//     Long displayOrder;
// }