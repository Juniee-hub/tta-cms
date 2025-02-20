// public class UpdateCmsContentReqDTO {
//     @Schema(name = "contentType", description = "구분 - 코드 id", example = "28")
//     @NotNull(message = "컨텐츠 타입은 필수 입력값입니다")
//     @Min(value = 28, message = "컨텐츠 타입은 28 이상 입니다.")
//     private Long contentType;

//     @Schema(name = "content", description = "내용", example = "웹 에디터의 리치 텍스트 데이터가 들어갑니다. 수정본의 데이터가 있습니다.")
//     @NotBlank(message = "컨텐츠 내용은 필수 입력값입니다")
//     private String content;
// }