// public class CreateCmsIpReqDTO {
//     @Schema(name = "name", description = "관리용 이름", example = "비정상적 접근 사용자 2")
//     @NotBlank(message = "관리용 이름은 필수 입력 항목입니다")
//     @Size(min = 1, max = 100, message = "관리용 이름은 1 ~ 100자 까지 가능합니다")
//     private String name;

//     @Schema(name = "ipAddr", description = "IP 주소", example = "73.227.130.86")
//     @NotBlank(message = "IP 주소는 필수 입력 항목입니다")
//     @Pattern(regexp = "^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$",
//             message = "IP 주소 형식이 올바르지 않습니다.")
//     private String ipAddr;

//     @Schema(name = "permitFlag", description = "허용 여부", example = "Y")
//     @NotBlank(message = "허용 여부는 필수 입력 항목입니다")
//     @Pattern(regexp = "^[YN]$", message = "허용 여부는 Y 또는 N 만 가능합니다")
//     private String permitFlag;
// }

// public class UpdateCmsIpReqDTO {
//     @Schema(name = "ipId", description = "허용 ip id", example = "1")
//     @NotNull(message = "허용 ip ID는 필수 입력 항목입니다")
//     @Min(value = 1, message = "허용 ip ID는 1 이상 이어야 합니다")
//     @Max(value = 9223372036854775806L, message = "허용 ip ID는 9223372036854775806 이하만 가능합니다.")
//     private Long ipId;

//     @Schema(name = "name", description = "관리용 이름", example = "비정상적 접근 사용자 1 수정")
//     @NotBlank(message = "관리용 이름은 필수 입력 항목입니다")
//     @Size(min = 1, max = 100, message = "관리용 이름은 1 ~ 100자 까지 가능합니다")
//     private String name;

//     @Schema(name = "ipAddr", description = "IP 주소", example = "73.227.130.85")
//     @NotBlank(message = "IP 주소는 필수 입력 항목입니다")
//     @Pattern(regexp = "^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$",
//             message = "IP 주소 형식이 올바르지 않습니다.")
//     private String ipAddr;

//     @Schema(name = "permitFlag", description = "허용 여부", example = "N")
//     @NotBlank(message = "허용 여부는 필수 입력 항목입니다")
//     @Pattern(regexp = "^[YN]$", message = "허용 여부는 Y 또는 N 만 가능합니다")
//     private String permitFlag;
// }


