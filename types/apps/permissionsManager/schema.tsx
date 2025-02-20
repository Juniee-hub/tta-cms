// public class CreateCmsAuthReqDTO {
//     @Schema(name = "authName", description = "권한명", example = "표준화 포털 게시판 관리자")
//     @NotBlank(message = "권한명은 필수 입력 항목입니다")
//     @Size(min = 1, max = 100, message = "권한명은 1 ~ 100 자 이하만 가능합니다")
//     private String authName;

//     @Schema(name = "cmsMenuIds", description = "cms 권한 메뉴 id 목록, 최상위 메뉴 id 부터 최하위 메뉴 id 모두 입력 필요", example = "[1, 2, 3, ...]")
//     private List<Long> cmsMenuIds;
// }



// public class UpdateCmsAuthReqDTO {
//     @Schema(name = "authId", description = "권한 ID", example = "5")
//     @NotNull(message = "권한 ID는 필수입니다")
//     @Min(value = 1, message = "권한 ID는 1 이상이어야 합니다")
//     @Max(value = 9223372036854775806L, message = "권한 ID는 9223372036854775806 이하만 가능합니다.")
//     private Long authId;

//     @Schema(name = "authName", description = "변경할 권한명을 입력하세요", example = "수정된 권한명 1")
//     @NotBlank(message = "권한명은 필수 입력 항목입니다")
//     @Size(min = 1, max = 100, message = "권한명은 1 ~ 100 자 이하만 가능합니다")
//     private String authName;

//     @Schema(name = "addedCmsMenuIds", description = "추가된 cms 권한 메뉴 id 목록", example = "{10, 11, 12, 13}", nullable = true)
//     private List<Long> addedCmsMenuIds;

//     @Schema(name = "deletedCmsMenuIds", description = "삭제된 CMS 권한 메뉴 id 목록", example = "{1, 2, 3}", nullable = true)
//     private List<Long> deletedCmsMenuIds;
// }



// public class DeleteCmsAuthReqDTO {
//     @Schema(name = "authId", description = "삭제할 권한 ID", example = "9")
//     @NotNull(message = "삭제할 권한 ID는 필수입니다")
//     @Min(value = 1, message = "삭제할 권한 ID는 1 이상이어야 합니다")
//     @Max(value = 9223372036854775806L, message = "삭제할 권한 ID는 9223372036854775806 이하만 가능합니다.")
//     private Long authId;
// }