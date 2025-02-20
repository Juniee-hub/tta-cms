// public class CreateCmsSurveyReqDTO {
//     @Schema(name = "category", description = "구분값", example = "1")
//     @NotNull(message = "구분값을 입력해주세요.")
//     @Min(value = 1, message = "구분값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "구분값은 9223372036854775807보다 클 수 없습니다.")
//     private Long category;
//     @Schema(name = "activeFlag", description = "활성여부", example = "Y")
//     @NotBlank(message = "활성여부를 입력해주세요.")
//     @Pattern(regexp = "^([YN])$", message = "활성여부는 Y 또는 N 값만 허용합니다.")
//     private String activeFlag;
//     @Schema(name = "surveyName", description = "설문명", example = "2024-12-03 설문지 제목")
//     @NotBlank(message = "설문명을 입력해주세요")
//     @Length(min = 1, max = 200, message = "설문명은 200자 이내여야 합니다.")
//     private String surveyName;
// }

// public class UpdateCmsSurveyReqDTO {
//     @Schema(name = "surveyId", description = "설문조사ID", example = "1")
//     @NotNull(message = "설문조사ID값을 입력해주세요.")
//     @Min(value = 1, message = "설문조사ID값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "설문조사ID값은 9223372036854775807보다 클 수 없습니다.")
//     private Long surveyId;
//     @Schema(name = "category", description = "구분값", example = "1")
//     @NotNull(message = "구분값을 입력해주세요.")
//     @Min(value = 1, message = "구분값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "구분값은 9223372036854775807보다 클 수 없습니다.")
//     private Long category;
//     @Schema(name = "activeFlag", description = "활성여부", example = "Y")
//     @NotBlank(message = "활성여부를 입력해주세요.")
//     @Pattern(regexp = "^([YN])$", message = "활성여부는 Y 또는 N 값만 허용합니다.")
//     private String activeFlag;
//     @Schema(name = "surveyName", description = "설문명", example = "2024-12-03 수정된 설문명")
//     @NotBlank(message = "설문명을 입력해주세요")
//     @Length(min = 1, max = 200, message = "설문명은 200자 이내여야 합니다.")
//     private String surveyName;
// }

// public class CreateCmsSurveyDetailReqDTO {
//     @Schema(name = "surveyId", description = "설문조사Id값", example = "1")
//     @NotNull(message = "설문조사ID값을 입력해주세요.")
//     @Min(value = 1, message = "설문조사ID값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "설문조사ID값은 9223372036854775807보다 클 수 없습니다.")
//     private Long surveyId;
//     @Schema(name = "surveyDetails", description = "설문조사 상세 내용 리스트", example = "[\n" +
//             "        {\n" +
//             "            \"surveyId\": 1,\n" +
//             "            \"num\": 1,\n" +
//             "            \"type\": 1,\n" +
//             "            \"content\": \"첫번째 객관식 내용입니다.\",\n" +
//             "            \"optionDetails\": [\n" +
//             "                {\n" +
//             "                    \"num\": 1,\n" +
//             "                    \"content\": \"첫번째 객관식 상세 질문 내용입니다.\"\n" +
//             "                },\n" +
//             "                {\n" +
//             "                    \"num\": 2,\n" +
//             "                    \"content\": \"두번째 객관식 상세 질문 내용입니다.\"\n" +
//             "                }\n" +
//             "            ]\n" +
//             "        },\n" +
//             "        {\n" +
//             "            \"surveyId\": 1,\n" +
//             "            \"num\": 2,\n" +
//             "            \"type\": 2,\n" +
//             "            \"content\": \"두번째 주관식 내용입니다.\",\n" +
//             "            \"optionDetails\": null\n" +
//             "        },\n" +
//             "        {\n" +
//             "            \"surveyId\": 1,\n" +
//             "            \"num\": 3,\n" +
//             "            \"type\": 1,\n" +
//             "            \"content\": \"세번째 내용입니다.\",\n" +
//             "            \"optionDetails\": [\n" +
//             "                {\n" +
//             "                    \"num\": 1,\n" +
//             "                    \"content\": \"첫번째11 객관식 상세 질문 내용입니다.\"\n" +
//             "                },\n" +
//             "                {\n" +
//             "                    \"num\": 2,\n" +
//             "                    \"content\": \"두번째22 객관식 상세 질문 내용입니다.\"\n" +
//             "                }\n" +
//             "            ]\n" +
//             "        }\n" +
//             "\n" +
//             "    ]"
//     )
//     @NotNull(message = "설문조사 하위항목을 입력해주세요.")
//     List<SurveyDetail> surveyDetails;
// }

// public class UpdateCmsSurveyDetailReqDTO {
//     @Schema(name = "surveyId", description = "설문조사ID", example = "1")
//     @NotNull(message = "설문조사ID값을 입력해주세요.")
//     @Min(value = 1, message = "설문조사ID값은 1보다 작을 수 없습니다.")
//     @Max(value = 9223372036854775807L, message = "설문조사ID값은 9223372036854775807보다 클 수 없습니다.")
//     private Long surveyId;
//     @Schema(name = "surveyUpdateDetails", description = "설문조사 수정 상세 리스트", example = "[\n" +
//             "        {\n" +
//             "            \"questionId\": 1,\n" +
//             "            \"num\": 1,\n" +
//             "            \"type\": 2,\n" +
//             "            \"content\": \"수정된 주관식 내용입니다.\",\n" +
//             "            \"optionUpdateDetails\": null\n" +
//             "        },\n" +
//             "        {\n" +
//             "            \"questionId\": 2,\n" +
//             "            \"num\": 2,\n" +
//             "            \"type\": 2,\n" +
//             "            \"content\": \"수정된 두번째 유형이 같은 내용입니다.\",\n" +
//             "            \"optionUpdateDetails\": null\n" +
//             "        },\n" +
//             "        {\n" +
//             "            \"questionId\": 3,\n" +
//             "            \"num\": 3,\n" +
//             "            \"type\": 1,\n" +
//             "            \"content\": \"수정된 세번째 유형이 같은 내용입니다.\",\n" +
//             "            \"optionUpdateDetails\": [\n" +
//             "                {\n" +
//             "                    \"optionId\": 1,\n" +
//             "                    \"num\": 1,\n" +
//             "                    \"content\": \"수정된 객관식 첫번째 질문입니다.11\"\n" +
//             "                },\n" +
//             "                {\n" +
//             "                    \"optionId\": null,\n" +
//             "                    \"num\": 2,\n" +
//             "                    \"content\": \"새롭게 추가된 두번째 질문입니다.22\"\n" +
//             "                },\n" +
//             "                {\n" +
//             "                    \"optionId\": null,\n" +
//             "                    \"num\": 3,\n" +
//             "                    \"content\": \"새롭게 추가된 세번째 질문입니다.33\"\n" +
//             "                }\n" +
//             "            ]\n" +
//             "        }\n" +
//             "    ]")
//     @NotNull(message = "설문조사 하위항목을 입력해주세요.")
//     List<SurveyUpdateDetail> surveyUpdateDetails;
// }
