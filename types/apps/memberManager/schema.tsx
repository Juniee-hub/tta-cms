// public class CreateUserInfoAuditLogReqDTO {
//     @Schema(name = "siteCodeId", description = "사이트 코드", example = "2")
//     @NotNull(message = "사이트 코드는 필수 입력 항목입니다")
//     @Min(value = 2, message = "사이트 코드는 2만 가능합니다")
//     @Max(value = 2, message = "사이트 코드는 2만 가능합니다")
//     private Long siteCodeId;

//     @Schema(name = "taskType", description = "수행업무 : 조회", example = "조회")
//     @NotBlank(message = "수행업무는 필수 입력 항목입니다")
//     @Pattern(regexp = "^(조회)$", message = "수행업무는 조회만 입력 가능합니다") // TODO : 수행업무의 경우 새롭게 추가 가능
//     private String taskType;

//     @Schema(name = "purpose", description = "열람목적", example = "긴급한 연락을 위한 조회")
//     @NotBlank(message = "열람목적은 필수 입력 항목입니다")
//     @Size(min = 1, max = 1300, message = "열람목적은 1 ~ 1300 자의 길이에서 가능합니다.")
//     private String purpose;

//     @Schema(name = "taskUserIp", description = "접속지 IP", example = "123.123.123.123")
//     @NotBlank(message = "IP 주소는 필수 입력 항목입니다")
//     @Pattern(regexp = "^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$",
//             message = "IP 주소 형식이 올바르지 않습니다.")
//     private String taskUserIp;

//     @Schema(name = "targetUser", description = "정보주체 id", example = "kimTester")
//     @NotBlank(message = "정보주체 id는 필수 입력 항목입니다")
//     @Size(min = 1, max = 100, message = "정보주체 id는 1 ~ 100 자의 길이에서 가능합니다.")
//     private String targetUser;
// }