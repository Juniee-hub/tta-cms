// public class CreateCmsPrivacyPolicyReqDTO {
//     @Schema(name = "siteCodeId", description = "사이트 코드 id", example = "2")
//     @NotNull(message = "사이트 코드는 필수 입력 항목입니다")
//     @Min(value = 2, message = "사이트 코드는 2만 가능합니다")
//     @Max(value = 2, message = "사이트 코드는 2만 가능합니다")
//     private Long siteCodeId;

//     @Schema(name = "title", description = "제목", example = "개인정보 수집 및 이용 동의")
//     @NotBlank(message = "제목은 필수 입력 항목입니다")
//     @Size(min = 1, max = 300, message = "제목은 1 ~ 300자 이하만 가능합니다")
//     private String title;

//     @Schema(name = "content", description = "약관 내용", example = "개인정보 동의 약관 샘플 데이터 입니다. 해당 내용은 웹 에디터로 작성된 리치 텍스트 입니다.")
//     @NotBlank(message = "약관 내용은 필수값입니다.")
//     private String content;

//     @Schema(name = "activeFlag", description = "사용 여부", example = "Y")
//     @NotBlank(message = "사용여부는 필수 입력 항목입니다")
//     @Pattern(regexp = "^[YN]$", message = "사용여부는 Y 또는 N만 가능합니다")
//     private String activeFlag;

//     @Schema(name = "displayOrder", description = "노출 순서", example = "1")
//     @NotNull(message = "노출순서는 필수 입력 항목입니다")
//     @Min(value = 1, message = "노출순서는 1 이상만 가능합니다")
//     @Max(value = 9223372036854775806L, message = "노출순서는 9223372036854775806 이하만 가능합니다.")
//     private Long displayOrder;
// }


// public class UpdateCmsPrivacyPolicyReqDTO {
//     @Schema(name = "privacyPolicyId", description = "개인정보 약관 id", example = "1")
//     @NotNull(message = "개인정보 약관 ID는 필수 입력 항목입니다")
//     @Min(value = 1, message = "개인정보 약관 ID는 1 이상이어야 합니다")
//     @Max(value = 9223372036854775806L, message = "개인정보 약관 ID는 9223372036854775806 이하만 가능합니다.")
//     private Long privacyPolicyId;

//     @Schema(name = "title", description = "제목", example = "개인정보 수집 및 이용 동의")
//     @NotBlank(message = "제목은 필수 입력 항목입니다")
//     @Size(min = 1, max = 300, message = "제목은 1 ~ 300자 이하만 가능합니다")
//     private String title;

//     @Schema(name = "content", description = "약관 내용", example = "개인정보 동의 약관 샘플 데이터 입니다. 해당 내용은 웹 에디터로 작성된 리치 텍스트 입니다.")
//     @NotBlank(message = "약관 내용은 필수값입니다.")
//     private String content;

//     @Schema(name = "activeFlag", description = "사용 여부", example = "Y")
//     @NotBlank(message = "사용여부는 필수 입력 항목입니다")
//     @Pattern(regexp = "^[YN]$", message = "사용여부는 Y 또는 N만 가능합니다")
//     private String activeFlag;

//     @Schema(name = "displayOrder", description = "노출 순서", example = "1")
//     @NotNull(message = "노출순서는 필수 입력 항목입니다")
//     @Min(value = 1, message = "노출순서는 1 이상만 가능합니다")
//     @Max(value = 9223372036854775806L, message = "노출순서는 9223372036854775806 이하만 가능합니다.")
//     private Long displayOrder;
// }


// public class GetCmsPrivacyPolicyUnitReqDTO {
//     @Schema(name = "siteCodeId", description = "사이트 코드 id", example = "2")
//     @NotNull(message = "사이트 코드 ID는 필수값입니다.")
//     @Min(value = 2, message = "사이트 코드 ID는 2(포털)만 가능합니다.")
//     @Max(value = 2, message = "사이트 코드 ID는 2(포털)만 가능합니다.")
//     private Long siteCodeId;

//     @Schema(name = "searchType", description = "검색필터 ex) title(제목)", example = "title")
//     @Pattern(regexp = "^(|title)$",
//             message = "검색필터는 \"title\" 만 가능합니다. 철자가 대소문자까지 정확히 일치해야합니다.")
//     private String searchType;

//     @Schema(name = "keyword", description = "검색어", example = "활용")
//     @Size(max = 300, message = "검색어는 300자 까지 가능합니다.")
//     private String keyword;
// }