// public class UpdateCmsMenuReqDTO {
//     @Schema(name = "cmsMenuId", description = "CMS 메뉴 id", example = "23")
//     @NotNull(message = "CMS 메뉴 ID는 필수입니다")
//     @Min(value = 1, message = "CMS 메뉴 ID는 1 이상이어야 합니다")
//     @Max(value = 9223372036854775806L, message = "CMS 메뉴 ID는 9223372036854775806 이하만 가능합니다.")
//     private Long cmsMenuId;

//     @Schema(name = "activeFlag", description = "사용여부", example = "N")
//     @NotNull(message = "사용여부는 필수입니다")
//     @Pattern(regexp = "^[YN]$", message = "사용여부는 Y 또는 N 이어야 합니다")
//     private String activeFlag;

//     @Schema(name = "upMenuId", description = "상위 메뉴 id", example = "7")
//     @NotNull(message = "상위 메뉴 ID는 필수입니다")
//     @Min(value = 1, message = "상위 메뉴 ID는 1 이상이어야 합니다")
//     @Max(value = 9223372036854775806L, message = "상위 메뉴 ID는 9223372036854775806 이하만 가능합니다.")
//     private Long upMenuId;
// }