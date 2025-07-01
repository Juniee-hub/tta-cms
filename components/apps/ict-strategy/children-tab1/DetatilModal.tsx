import { FC } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { ResponsiveTable } from '@/components/ui/ResponsiveTable';
import { GetPopularityEntryResponse } from "@/types/icts/types";





interface ViewProps {
  entryDetail: GetPopularityEntryResponse;
}

const keywordColumns = [
  {header: "No", key: "index", align: "center", type: "index"},
  {header: "종류", key: "subName", align: "center"},
  {header: "분야", key: "techDiv", align: "center"},
  {header: "버전", key: "version", align: "center"},
  {header: "표준화 대상 기술명", key: "targetTechName", align: "center"},
  {header: "중점 표준화 항목명", key: "focusedItemName", align: "center"},
]

const InternationalView: FC<ViewProps> = ({ entryDetail }) => {
  const columns = [
    {header: "No", key: "index", align: "center", type: "index"},
    {header: "사업명", key: "bgprjnm", align: "center"},
    {header: "과제명", key: "sbjtnm", align: "center"},
    {header: "기획연도", key: "tstart", type: "date", align: "center"},
    {header: "성과유형", key: "stdgrp", align: "center"},
    {header: "성과채택연도", key: "aprvldt", align: "center"},
    {header: "표준특허", key: "stdopat", align: "center"},
  ]

  return (
    <div className="flex flex-col gap-[3rem]">
      <div className="flex flex-col gap-[1rem]">
        <h3 className="subpage-sub-title">
          표준 상세 정보
        </h3>
        <div className="overflow-x-auto">
          <table className=" table-detail  notice-table modal-table ">
            <tbody>
              <tr>
                <th>
                  표준화기구
                </th>
                <td>
                  {entryDetail?.stdOrg}
                </td>
              </tr>
              <tr>
                <th>
                  표준번호
                </th>
                <td>
                  {entryDetail?.stdNum}
                </td>
              </tr>
              <tr>
                <th>
                  표준명
                </th>
                <td>
                  {entryDetail?.stdName}
                </td>
              </tr>
              <tr>
                <th>
                  내용요약
                </th>
                <td>
                  {entryDetail?.stdDesc}
                </td>
              </tr>
              <tr>
                <th>
                  표준 URL
                </th>
                <td>
                  <Link
                    href={entryDetail?.url || ""}
                    target="_blank"
                  >
                    {entryDetail?.url || "-"}
                  </Link>
                </td>
              </tr>
              <tr>
                <th>
                  제정년도
                </th>
                <td>
                  {entryDetail?.acceptedYear}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {entryDetail?.keywords && entryDetail.keywords.length > 0 && (
        <div className="flex flex-col gap-[1rem]">
          <h3 className="subpage-sub-title">
            표준화 전략 정보
          </h3>
          <ResponsiveTable
            columns={keywordColumns}
            data={entryDetail.keywords.map((keyword, index) => ({
              ...keyword,
              version: `Ver.${keyword.version}`,
            }))}
            horizontalClassName="notice-table modal-table"
            verticalClassName="notice-table table-detail modal-table"
          />
        </div>
      )}
      

      {entryDetail?.studyInfoDTO && entryDetail.studyInfoDTO.length > 0 && (
        <div className="flex flex-col gap-tta-krds-8">
          <h3 className="subpage-sub-title">
            표준성과정보
          </h3>
          <ResponsiveTable
            columns={columns}
            data={entryDetail.studyInfoDTO}
            horizontalClassName="notice-table modal-table"
            verticalClassName="notice-table table-detail modal-table"
          />
        </div>
      )}
    </div>
  );
};

const TTAView: FC<ViewProps> = ({ entryDetail }) => {
  
  const columns = [
    {header: "No", key: "index", align: "center", type: "index"},
    {header: "사업명", key: "bgprjnm", align: "center"},
    {header: "과제명", key: "sbjtnm", align: "center"},
    {header: "기획연도", key: "tstart", type: "date", align: "center"},
    {header: "성과유형", key: "stdgrp", align: "center"},
    {header: "성과채택연도", key: "aprvldt", align: "center"},
    {header: "표준특허", key: "stdopat", align: "center"},
  ]

  const studyColumns = [
    {header: "표준번호", key: "stdNum", align: "center"},
    {header: "표준명", key: "stdName", align: "center "},
    {header: "제개정일", key: "updatedDate", type: "date", align: "center"},
    {header: "구분", key: "type", align: "center"},
    {header: "유효여부", key: "validFlag", align: "center"},
    {header: "IPR확약서", key: "iprFileApiPath", type: "link", delimiter: "없음", align: "center"},
    {header: "파일", key: "stdFileApiPath", type: "link", delimiter: "없음", align: "center"  },
  ]

  return (
    <div className="flex flex-col gap-[3rem]">
      <div className="flex flex-col gap-[1rem]">
        <h3 className="subpage-sub-title">
          표준 상세 정보
        </h3>
        <table className="notice-table table-detail modal-table">
          <tbody>
            <tr>
              <th>
                표준번호
              </th>
              <td>
                {entryDetail.ttaInfoDTO?.stdNum}
              </td>
            </tr>
            <tr>
              <th>
                제개정일
              </th>
              <td>
                {entryDetail.ttaInfoDTO?.updatedDate ? format(new Date(entryDetail.ttaInfoDTO?.updatedDate), "yyyy-MM-dd") : "-"}
              </td>
            </tr>
            <tr>
              <th>
                총페이지
              </th>
              <td>
                {entryDetail.ttaInfoDTO?.totalPage}
              </td>
            </tr>
            <tr>
              <th>
                {"한글\n 표준명"}
              </th>
              <td>
                {entryDetail.ttaInfoDTO?.stdNameKr}
              </td>
            </tr>
            <tr>
              <th>
                {"영문\n 표준명"}
              </th>
              <td>
                {entryDetail.ttaInfoDTO?.stdNameEng}
              </td>
            </tr>
            <tr>
              <th>
                {"한글\n 내용요약"}
              </th>
              <td>
                {entryDetail.ttaInfoDTO?.stdDescKr}
              </td>
            </tr>
            <tr>
              <th>
                {"영문\n 내용요약"}
              </th>
              <td>
                {entryDetail.ttaInfoDTO?.stdDescEng}
              </td>
            </tr>
            <tr>
              <th >
                {"관련 IPR\n확약서"}
              </th>
              <td>
                {entryDetail.ttaInfoDTO?.ipr}
              </td>
            </tr>
            <tr>
              <th>
                관련파일
              </th>
              <td>
                <Link
                  href={entryDetail.ttaInfoDTO?.iprFile || ""}
                  target="_blank"
                >
                  {entryDetail.ttaInfoDTO?.iprFile?.split("/").pop() || "-"}
                </Link>
              </td>
            </tr>
            <tr>
              <th>
                표준 이력
              </th>
              <td className="w-full max-w-0 overflow-x-auto">
                {entryDetail.ttaInfoDTO?.records &&
                  entryDetail.ttaInfoDTO.records.length > 0 && (
                    <ResponsiveTable
                      columns={studyColumns}
                      data={entryDetail.ttaInfoDTO.records}
                      horizontalClassName="notice-table modal-table "
                      verticalClassName="notice-table table-detail modal-table "
                      // thStyle=
                    />
                  )}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {entryDetail?.keywords && entryDetail.keywords.length > 0 && (
        <div className="flex flex-col gap-tta-krds-8">
          <h3 className="subpage-sub-title">
            표준화 전략 정보
          </h3>
          <ResponsiveTable
            columns={keywordColumns}
            data={entryDetail.keywords.map((keyword, index) => ({
              ...keyword,
              version: `Ver.${keyword.version}`,
            }))}
            horizontalClassName="notice-table modal-table"
            verticalClassName="notice-table table-detail modal-table"
          />
        </div>
      )}
     
      {entryDetail?.studyInfoDTO && entryDetail.studyInfoDTO.length > 0 && (
         <div className="flex flex-col gap-[1rem]">
            <h3 className="subpage-sub-title">
              표준성과정보
            </h3>
            <ResponsiveTable
              columns={columns}
              data={entryDetail.studyInfoDTO}
              horizontalClassName="notice-table  modal-table"
              verticalClassName="notice-table table-detail modal-table"
              
            />
        </div>
      )}

    </div>
  );
};


export { InternationalView, TTAView };