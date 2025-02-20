// public class CreateCmsManagerAuthReqDTO {
//     @Schema(name = "targetLoginId", description = "권한 추가할 관리자 로그인 ID", example = "testManager")
//     @NotBlank(message = "관리자 로그인 ID는 필수 입력 항목입니다")
//     @Size(min = 1, max = 100, message = "관리자 로그인 ID는 1 ~ 100자 까지 가능합니다.")
//     private String targetLoginId;

//     @Schema(name = "authIds", description = "추가할 권한 ID 리스트", example = "[1, 2, 3, 4, ...]")
//     @NotEmpty(message = "추가할 권한을 선택해주세요.")
//     private List<Long> authIds;
// }


// public class DeleteCmsManagerAuthUnitReqDTO {
//     @Schema(name = "targetLoginId", description = "권한 추가할 관리자 로그인 ID", example = "testManager")
//     @NotBlank(message = "관리자 로그인 ID는 필수 입력 항목입니다")
//     @Size(min = 1, max = 100, message = "관리자 로그인 ID는 1 ~ 100자 까지 가능합니다.")
//     private String targetLoginId;

//     @Schema(name = "authIds", description = "삭제할 권한 ID 리스트", example = "[1, 2, 3]")
//     @NotEmpty(message = "삭제할 권한을 선택해주세요.")
//     private List<Long> authIds;
// }