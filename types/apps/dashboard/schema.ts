// public class GetCmsErrorLogUnitReqDTO {
//     @Schema(name = "searchType", description = "검색필터 ex) className(클래스명), methodName(메소드명), reason(에러 사유), createdDate(발생일시)", example = "reason")
//     @Pattern(regexp = "^(|className|methodName|reason|createdDate)$",
//             message = "검색필터는 \"className\", \"methodName\", \"reason\", \"createdDate\", 4가지 경우만 가능합니다. 철자가 대소문자까지 정확히 일치해야합니다.")
//     private String searchType;

//     @Schema(name = "keyword", description = "검색어", example = "NotFound")
//     @Size(max = 300, message = "검색어는 300자 까지 가능합니다.")
//     private String keyword;

//     @Schema(name = "startDate", description = "등록일 검색 - 시작일, 데이트 픽커로 입력, 포맷 : yyyy-mm-ddT00:00:00, 검색필터로 발생일시를 선택한 경우 필수", example = "2024-11-08T00:00:00")
//     @DateTimeFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
//     private LocalDateTime startDate;

//     @Schema(name = "endDate", description = "등록일 검색 - 종료일, 데이트 픽커로 입력, 포맷 : yyyy-mm-ddT23:59:59, 검색필터로 발생일시를 선택한 경우 필수", example = "2024-11-31T23:59:59")
//     @DateTimeFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
//     private LocalDateTime endDate;
// }