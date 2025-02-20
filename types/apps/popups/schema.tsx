// public class CreateCmsPopupReqDTO {
//     @Schema(name = "displayOrder", description = "노출 순서", example = "1")
//     @NotNull(message = "노출 순서는 필수 입력값입니다.")
//     @Min(value = 1, message = "노출 순서는 1 이상이어야 합니다.")
//     @Max(value = 9223372036854775806L, message = "노출 순서는 9223372036854775806 이하만 가능합니다.")
//     private Long displayOrder;

//     @Schema(name = "title", description = "팝업 제목", example = "테스트 팝업1")
//     @NotBlank(message = "팝업 제목은 필수 입력값입니다.")
//     @Size(min = 1, max = 300, message = "팝업 제목은 1 ~ 300자 까지 가능합니다.")
//     private String title;

//     @Schema(name = "startDate", description = "게시기간 - 시작일", example = "2024-11-08T03:13:33.761Z")
//     @NotNull(message = "시작일은 필수 입력값입니다.")
//     @FutureOrPresent(message = "시작일은 현재 시간 이후여야 합니다.")
//     private LocalDateTime startDate;

//     @Schema(name = "endDate", description = "게시기간 - 종료일", example = "2024-11-31T03:13:33.761Z") 
//     @NotNull(message = "종료일은 필수 입력값입니다.")
//     @FutureOrPresent(message = "종료일은 현재 시간 이후여야 합니다.")
//     private LocalDateTime endDate;

//     @Schema(name = "notAgainFlag", description = "다시보지 않기 여부", example = "Y")
//     @NotBlank(message = "다시보지 않기 여부는 필수 입력값입니다.")
//     @Pattern(regexp = "^[YN]$", message = "다시보지 않기 여부는 Y 또는 N 이어야 합니다.")
//     private String notAgainFlag;
// }


// public class UpdateCmsPopupReqDTO {
//     @NotNull(message = "팝업 ID는 필수입니다")
//     @Schema(name = "popupId", description = "팝업 ID", example = "7")
//     private Long popupId;

//     @NotNull(message = "노출 순서는 필수입니다")
//     @Min(value = 1, message = "노출 순서는 1 이상이어야 합니다")
//     @Max(value = 9223372036854775807L, message = "노출 순서는 9223372036854775807 이하이어야 합니다")
//     @Schema(name = "displayOrder", description = "노출 순서", example = "1")
//     private Long displayOrder;

//     @NotBlank(message = "팝업 제목은 필수입니다")
//     @Size(max = 200, message = "팝업 제목은 200자를 초과할 수 없습니다")
//     @Schema(name = "title", description = "팝업 제목", example = "테스트 팝업 - 1")
//     private String title;

//     @NotNull(message = "시작일은 필수입니다")
//     @Schema(name = "startDate", description = "게시기간 - 시작일", example = "2024-11-08T03:13:33.761Z")
//     private LocalDateTime startDate;

//     @NotNull(message = "종료일은 필수입니다")
//     @Schema(name = "endDate", description = "게시기간 - 종료일", example = "2024-11-15T03:13:33.761Z")
//     private LocalDateTime endDate;

//     @NotBlank(message = "다시보지 않기 여부는 필수입니다")
//     @Pattern(regexp = "^[YN]$", message = "다시보지 않기 여부는 Y 또는 N이어야 합니다")
//     @Schema(name = "notAgainFlag", description = "다시보지 않기 여부", example = "N")
//     private String notAgainFlag;

//     @NotBlank(message = "사용 여부는 필수입니다")
//     @Pattern(regexp = "^[YN]$", message = "사용 여부는 Y 또는 N이어야 합니다")
//     @Schema(name = "activeFlag", description = "사용 여부", example = "N")
//     private String activeFlag;

//     @Schema(name = "deleteFileIds", description = "파일삭제Id", example = "[1, 2, 3]")
//     private List<Long> deleteFileIds;
// }

