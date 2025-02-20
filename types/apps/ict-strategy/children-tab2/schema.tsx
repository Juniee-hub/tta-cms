// public class CreateKeywordRoadmapLinkReqDTO {
//     @Schema(name = "techFieldId", description = "기술분야 코드 ID : 113 ~ 118, 321 ~ 326", example = "113")
//     @NotNull(message = "기술분야ID값을 입력해주세요")
//     @Min(value = 1, message = "기술분야ID값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "기술분야ID값은 9223372036854775807보다 클 수 없습니다.")
//     private Long techFieldId;
//     @Schema(name = "levelId", description = "실질적으로 연결되는 구조 모델 레벨 id : levelId 중 가장 마지막 ID 입력, NOT NULL", example = "3")
//     @NotNull(message = "levelId값을 입력해주세요")
//     @Min(value = 1, message = "levelId값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "levelId값은 9223372036854775807보다 클 수 없습니다.")
//     private Long levelId;
//     @Schema(name = "levelId1", description = "1레벨 ID, nullable", example = "1")
//     @NotNull(message = "levelId1값을 입력해주세요")
//     @Min(value = 1, message = "levelId2값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "levelId1값은 9223372036854775807보다 클 수 없습니다.")
//     private Long levelId1;
//     @Schema(name = "levelId2", description = "2레벨 ID, nullable", example = "2")
//     @Min(value = 1, message = "levelId2값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "levelId2값은 9223372036854775807보다 클 수 없습니다.")
//     private Long levelId2;
//     @Schema(name = "levelId3", description = "3레벨 ID, nullable", example = "3")
//     @Min(value = 1, message = "levelId3값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "levelId3값은 9223372036854775807보다 클 수 없습니다.")
//     private Long levelId3;
//     @Schema(name = "levelId4", description = "4레벨 ID, nullable", example = "4")
//     @Min(value = 1, message = "levelId4값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "levelId4값은 9223372036854775807보다 클 수 없습니다.")
//     private Long levelId4;
//     @Schema(name = "levelId5", description = "5레벨 ID, nullable", example = "5")
//     @Min(value = 1, message = "levelId5값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "levelId5값은 9223372036854775807보다 클 수 없습니다.")
//     private Long levelId5;
//     @Schema(name = "levelId6", description = "6레벨 ID, nullable", example = "6")
//     @Min(value = 1, message = "levelId6값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "levelId6값은 9223372036854775807보다 클 수 없습니다.")
//     private Long levelId6;
//     @Schema(name = "levelId7", description = "7레벨 ID, nullable", example = "7")
//     @Min(value = 1, message = "levelId4값은 7보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "levelId7값은 9223372036854775807보다 클 수 없습니다.")
//     private Long levelId7;
//     @Schema(name = "version", description = "버전", example = "2024")
//     @NotNull(message = "version값을 입력해주세요")
//     @Min(value = 1, message = "version값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "version값은 9223372036854775807보다 클 수 없습니다.")
//     private Long version;
//     @Schema(name = "ictDetailId", description = "ict 하위 id, NOT NULL", example = "1")
//     @NotNull(message = "ictDetailId값을 입력해주세요")
//     @Min(value = 1, message = "ictDetailId값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "ictDetailId값은 9223372036854775807보다 클 수 없습니다.")
//     private Long ictDetailId;
//     @Schema(name = "targetTechName", description = "표준화대상기술명", example = "표준화대상기술명")
//     @NotBlank(message = "표준화대상기술명을 입력해주세요")
//     @Length(min = 1, max = 200, message = "표준화대상기술명은 200자 이내여야 합니다.")
//     private String targetTechName;
//     @Schema(name = "startPage", description = "시작 페이지", example = "12")
//     @NotNull(message = "startPage값을 입력해주세요")
//     @Min(value = 1, message = "startPage값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "startPage값은 9223372036854775807보다 클 수 없습니다.")
//     private Long startPage;
//     @Schema(name = "endPage", description = "종료 페이지", example = "24")
//     @NotNull(message = "endPage값을 입력해주세요")
//     @Min(value = 1, message = "endPage값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "endPage값은 9223372036854775807보다 클 수 없습니다.")
//     private Long endPage;
// }


// public class CreateKeywordStrategyLinkReqDTO {
//     @Schema(name = "techFieldId", description = "기술분야 코드 ID : 113 ~ 118, 321 ~ 326", example = "113")
//     @NotNull(message = "기술분야ID값을 입력해주세요")
//     @Min(value = 1, message = "기술분야ID값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "기술분야ID값은 9223372036854775807보다 클 수 없습니다.")
//     private Long techFieldId;
//     @Schema(name = "levelId", description = "실질적으로 연결되는 구조 모델 레벨 id : levelId 중 가장 마지막 ID 입력, NOT NULL", example = "3")
//     @NotNull(message = "levelId값을 입력해주세요")
//     @Min(value = 1, message = "levelId값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "levelId값은 9223372036854775807보다 클 수 없습니다.")
//     private Long levelId;
//     @Schema(name = "levelId1", description = "1레벨 ID, nullable", example = "1")
//     @NotNull(message = "levelId1값을 입력해주세요")
//     @Min(value = 1, message = "levelId2값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "levelId1값은 9223372036854775807보다 클 수 없습니다.")
//     private Long levelId1;
//     @Schema(name = "levelId2", description = "2레벨 ID, nullable", example = "2")
//     @Min(value = 1, message = "levelId2값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "levelId2값은 9223372036854775807보다 클 수 없습니다.")
//     private Long levelId2;
//     @Schema(name = "levelId3", description = "3레벨 ID, nullable", example = "3")
//     @Min(value = 1, message = "levelId3값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "levelId3값은 9223372036854775807보다 클 수 없습니다.")
//     private Long levelId3;
//     @Schema(name = "levelId4", description = "4레벨 ID, nullable", example = "4")
//     @Min(value = 1, message = "levelId4값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "levelId4값은 9223372036854775807보다 클 수 없습니다.")
//     private Long levelId4;
//     @Schema(name = "levelId5", description = "5레벨 ID, nullable", example = "5")
//     @Min(value = 1, message = "levelId5값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "levelId5값은 9223372036854775807보다 클 수 없습니다.")
//     private Long levelId5;
//     @Schema(name = "levelId6", description = "6레벨 ID, nullable", example = "6")
//     @Min(value = 1, message = "levelId6값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "levelId6값은 9223372036854775807보다 클 수 없습니다.")
//     private Long levelId6;
//     @Schema(name = "levelId7", description = "7레벨 ID, nullable", example = "7")
//     @Min(value = 1, message = "levelId4값은 7보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "levelId7값은 9223372036854775807보다 클 수 없습니다.")
//     private Long levelId7;
//     @Schema(name = "version", description = "버전", example = "2024")
//     @NotNull(message = "version값을 입력해주세요")
//     @Min(value = 1, message = "version값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "version값은 9223372036854775807보다 클 수 없습니다.")
//     private Long version;
//     @Schema(name = "ictDetailId", description = "ict 하위 id, NOT NULL", example = "1")
//     @NotNull(message = "ictDetailId값을 입력해주세요")
//     @Min(value = 1, message = "ictDetailId값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "ictDetailId값은 9223372036854775807보다 클 수 없습니다.")
//     private Long ictDetailId;
//     @Schema(name = "targetTechName", description = "표준화대상기술명", example = "표준화대상기술명")
//     @NotBlank(message = "표준화대상기술명을 입력해주세요")
//     @Length(min = 1, max = 200, message = "표준화대상기술명은 200자 이내여야 합니다.")
//     private String targetTechName;

//     @Schema(name = "focusedStdItems", description = "중점 표준화 항목 리스트",
//             example = "[{" +
//                     "      \"itemName\" : \"항목명\"," +
//                     "      \"startPage\": 10," +
//                     "      \"endPage\": 20" +
//                     "    }]")
//     @NotNull(message = "중점 표준화 항목 리스트를 입력해주세요")
//     private List<CreateFocusedStdItemReqDTO> focusedStdItems;
// }

// public class UpdateKeywordStrategyLinkReqDTO {
//     @Schema(name = "keywordLinkId", description = "수정할 키워드 연결 ID", example = "91")
//     @NotNull(message = "키워드 연결 ID값을 입력해주세요")
//     @Min(value = 1, message = "키워드 연결 ID값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "키워드 연결 ID값은 9223372036854775807보다 클 수 없습니다.")
//     private Long keywordLinkId;
//     @Schema(name = "techFieldId", description = "기술분야 코드 ID : 113 ~ 118, 321 ~ 326", example = "113")
//     @NotNull(message = "기술분야ID값을 입력해주세요")
//     @Min(value = 1, message = "기술분야ID값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "기술분야ID값은 9223372036854775807보다 클 수 없습니다.")
//     private Long techFieldId;
//     @Schema(name = "version", description = "버전", example = "2024")
//     @NotNull(message = "version값을 입력해주세요")
//     @Min(value = 1, message = "version값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "version값은 9223372036854775807보다 클 수 없습니다.")
//     private Long version;
//     @Schema(name = "ictDetailId", description = "ict 하위 id, NOT NULL", example = "1")
//     @NotNull(message = "ictDetailId값을 입력해주세요")
//     @Min(value = 1, message = "ictDetailId값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "ictDetailId값은 9223372036854775807보다 클 수 없습니다.")
//     private Long ictDetailId;
//     @Schema(name = "targetTechName", description = "표준화대상기술명", example = "표준화대상기술명")
//     @NotBlank(message = "표준화대상기술명을 입력해주세요")
//     @Length(min = 1, max = 200, message = "표준화대상기술명은 200자 이내여야 합니다.")
//     private String targetTechName;
//     @Schema(name = "focusedStdItems", description = "수정 또는 추가할 중점 표준화 항목 리스트",
//             example = "[{" +
//                     "      \"focusedStdItemId\" : 12," +
//                     "      \"itemName\" : \"항목명\"," +
//                     "      \"startPage\": 10," +
//                     "      \"endPage\": 20" +
//                     "    }]")
//     @NotNull(message = "중점 표준화 항목 리스트를 입력해주세요")
//     private List<UpdateFocusedStdItemReqDTO> focusedStdItems;
//     @Schema(name = "deleteFocusedStdItemIds", description = "삭제할 중점 표준화 항목 ID 리스트", example = "[1,2]")
//     private List<Long> deleteFocusedStdItemIds;
// }