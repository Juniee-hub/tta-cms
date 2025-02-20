// public class UpdateCmsUserInfoReqDTO {
//     @Schema(name = "targetLoginId", description = "변경 대상 유저의 로그인 아이디", example = "ttaKim")
//     @NotBlank(message = "변경 대상 유저의 로그인 아이디는 필수 입력 항목입니다")
//     @Size(min = 1, max = 100, message = "변경 대상 유저의 로그인 아이디는 1 ~ 100 자 까지 가능합니다.")
//     private String targetLoginId;

//     @Schema(name = "ttaStaffFlag", description = "TTA 직원 여부", example = "Y")
//     @NotBlank(message = "TTA 직원 여부는 필수 입력 항목입니다")
//     @Pattern(regexp = "^[YN]$", message = "TTA 직원 여부는 Y 또는 N만 가능합니다")
//     private String ttaStaffFlag;

//     @Schema(name = "department", description = "부서", example = "표준화위원회 사무국", nullable = true)
//     @Size(min = 1, max = 100, message = "부서는 1 ~ 100 자 까지 가능합니다.")
//     private String department;
//     @Schema(name = "position", description = "직위", example = "수석", nullable = true)
//     @Size(min = 1, max = 100, message = "직위는 1 ~ 100 자 까지 가능합니다.")
//     private String position;
// }

// public class DeleteCmsUserReqDTO {
//     @Schema(name = "targetLoginId", description = "삭제 대상 유저의 로그인 아이디", example = "ttaKim")
//     @NotBlank(message = "삭제 대상 유저의 로그인 아이디는 필수 입력 항목입니다")
//     @Size(min = 1, max = 100, message = "삭제 대상 유저의 로그인 아이디는 1 ~ 100 자의 길이에서 가능합니다.")
//     private String targetLoginId;
// }