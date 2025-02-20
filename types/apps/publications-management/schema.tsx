// public class CreateCmsPublicationReqDTO {
//     @Schema(name = "mainSection", description = "발간물의 자료 구분 정보 코드값", example = "정기간행물 코드값")
//     @Min(value = 34, message = "발간물의 자료 구분 정보 코드값는 34,35 이어야 합니다")
//     @Max(value = 35, message = "발간물의 자료 구분 정보 코드값는 34,35 이어야 합니다") // TODO : 코드값의 경우 새롭게 추가 가능
//     private Long mainSection;

//     @Schema(name = "subSection", description = "발간물의 자료 유형 정보 코드값", example = "해외 ICT 표준화 동향정보 코드값")
//     @Min(value = 37, message = "발간물의 자료 유형 정보 코드값는 37 ~ 39, 41 ~ 45 이어야 합니다")
//     @Max(value = 45, message = "발간물의 자료 유형 정보 코드값는 37, 38, 39, 41, 42, 43, 44, 45 이어야 합니다") // TODO : 코드값의 경우 새롭게 추가 가능
//     private Long subSection;

//     @Schema(name = "category", description = "발간물 카테고리 코드값", example = "월간정보 코드값")
//     @Min(value = 47, message = "발간물 카테고리 코드값는 47 ~ 54, 56, 57, 59 ~ 62 이어야 합니다")
//     @Max(value = 62, message = "발간물 카테고리 코드값는 47 ~ 54, 56, 57, 59 ~ 62 이어야 합니다") // TODO : 코드값의 경우 새롭게 추가 가능
//     private Long category;

//     @Schema(name = "year", description = "연도", example = "2024", nullable = true)
//     @Min(value = 1, message = "연도는 1 이상이어야 합니다")
//     @Max(value = 9223372036854775806L, message = "연도는 9223372036854775806 이하만 가능합니다.")
//     private Long year;

//     @Schema(name = "publishedDate", description = "발행일", example = "2024-11-08T03:13:33.761Z", nullable = true)
//     private LocalDateTime publishedDate;

//     @Schema(name = "title", description = "발간물 제목", example = "해외 ICT 표준화 동향정보(2024년 11월)")
//     @NotBlank(message = "발간물 제목은 필수 입력 항목입니다")
//     @Size(min = 1, max = 300, message = "발간물 제목은 1 ~ 300자 까지 가능합니다")
//     private String title;

//     @Schema(name = "writer", description = "저자", example = "TTA")
//     @NotBlank(message = "저자는 필수 입력 항목입니다")
//     @Size(min = 1, max = 100, message = "저자는 1 ~ 100자 까지 가능합니다")
//     private String writer;

//     @Schema(name = "department", description = "소속", example = "테스트 소속명")
//     @Size(min = 1, max = 100, message = "소속은 1 ~ 100자 까지 가능합니다")
//     private String department;

//     @Schema(name = "summary", description = "요약", example = "국제 공식표준화기구에 대한 추진체계 분석서")
//     @Size(max = 1300, message = "요약은 1300자 이하만 가능합니다")
//     private String summary;
// }


// public class UpdateCmsPublicationReqDTO {
//     @Schema(name = "publicationId", description = "발간물 ID", example = "1")
//     @NotNull(message = "발간물 ID는 필수입니다")
//     @Min(value = 1, message = "발간물 ID는 1 이상이어야 합니다")
//     @Max(value = 9223372036854775806L, message = "발간물 ID는 9223372036854775806 이하만 가능합니다.")
//     private Long publicationId;
    
//     @Schema(name = "category", description = "발간물 카테고리 코드값", example = "월간정보(59)")
//     @Min(value = 47, message = "발간물 카테고리 코드값는 47 ~ 54, 56, 57, 59 ~ 62 이어야 합니다")
//     @Max(value = 62, message = "발간물 카테고리 코드값는 47 ~ 54, 56, 57, 59 ~ 62 이어야 합니다") // TODO : 코드값의 경우 새롭게 추가 가능
//     private Long category;
    
//     @Schema(name = "year", description = "연도", example = "", nullable = true)
//     @Min(value = 1, message = "연도는 1 이상이어야 합니다")
//     @Max(value = 9223372036854775806L, message = "연도는 9223372036854775806 이하만 가능합니다.")
//     private Long year;
    
//     @Schema(name = "publishedDate", description = "발행일", example = "2024-11-08T03:13:33.761Z")
//     private LocalDateTime publishedDate;
    
//     @Schema(name = "title", description = "발간물 제목", example = "해외 ICT 표준화 동향정보(2024년 11월)")
//     @NotBlank(message = "발간물 제목은 필수 입력 항목입니다")
//     @Size(min = 1, max = 300, message = "발간물 제목은 1 ~ 300자 까지 가능합니다")
//     private String title;
    
//     @Schema(name = "writer", description = "저자", example = "TTA")
//     @NotBlank(message = "저자는 필수 입력 항목입니다")
//     @Size(min = 1, max = 100, message = "저자는 1 ~ 100자 까지 가능합니다")
//     private String writer;
    
//     @Schema(name = "department", description = "소속", example = "테스트 소속명")
//     @Size(min = 1, max = 100, message = "소속은 1 ~ 100자 까지 가능합니다")
//     private String department;
    
//     @Schema(name = "summary", description = "요약", example = "국제 공식표준화기구에 대한 추진체계 분석서")
//     @Size(max = 1300, message = "요약은 1300자 이하만 가능합니다")
//     private String summary;
    
//     @Schema(name = "deleteFileIds", description = "삭제할 파일 ID 값들", example = "[1, 2]")
//     private List<Long> deleteFileIds;
// }



// public class DeleteCmsPublicationReqDTO {
//     @Schema(name = "publicationId", description = "발간물 ID", example = "1")
//     @NotNull(message = "발간물 ID는 필수입니다")
//     @Min(value = 1, message = "발간물 ID는 1 이상이어야 합니다")
//     @Max(value = 9223372036854775806L, message = "발간물 ID는 9223372036854775806 이하만 가능합니다.")
//     private Long publicationId;
// }


// public class GetCmsPublicationUnitReqDTO {
//     @Schema(name = "mainSection", description = "발간물의 자료 구분 코드", example = "35")
//     @NotNull(message = "자료 구분 코드는 필수값입니다.")
//     @Min(value = 34, message = "발간물의 자료 구분 정보 코드값는 34,35 이어야 합니다")
//     @Max(value = 35, message = "발간물의 자료 구분 정보 코드값는 34,35 이어야 합니다") // TODO : 코드값의 경우 새롭게 추가 가능
//     private Long mainSection;

//     @Schema(name = "subSection", description = "발간물의 자료 유형 코드", example = "44")
//     @NotNull(message = "자료 유형 코드는 필수값입니다.")
//     @Min(value = 37, message = "발간물의 자료 유형 정보 코드값는 37 ~ 39, 41 ~ 45 이어야 합니다")
//     @Max(value = 45, message = "발간물의 자료 유형 정보 코드값는 37, 38, 39, 41, 42, 43, 44, 45 이어야 합니다") // TODO : 코드값의 경우 새롭게 추가 가능
//     private Long subSection;

//     @Schema(name = "category", description = "발간물 카테고리", example = "월간정보")
//     @Min(value = 47, message = "발간물의 카테고리 코드값는 47 ~ 54, 56~ 57, 59 ~ 62 이어야 합니다")
//     private Long category;

//     @Schema(name = "searchType", description = "검색필터 ex) 제목, 저자, 요약, 작성일 코드값", example = "title")
//     @Pattern(regexp = "^(|title|writer|summary)$",
//             message = "검색필터는 \"title\", \"writer\", \"summary\" 3 가지 경우만 가능합니다. 철자가 대소문자까지 정확히 일치해야합니다.")
//     private String searchType;

//     @Schema(name = "keyword", description = "검색어", example = "동향정보")
//     @Size(max = 300, message = "검색어는 300자 까지 가능합니다.")
//     private String keyword;
// }

