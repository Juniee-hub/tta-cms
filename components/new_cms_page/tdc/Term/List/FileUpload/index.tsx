import Title from '@/components/ui/new-cms/Title';
import BottomSection from './BottomSection';
import FormImgFile from '@/components/new_cms/common/form/FormImgFile';

//TODO: 양식, 코드파일 다운로드 로직 추가 필요
const FileUpload = () => {
    return (
        <>
            <Title>용어 관리</Title>
            <section className="mt-6 flex items-center border-b border-t border-b-[#CDD1D0] border-t-[#1E2124] text-[15px]">
                <h3 className="h-16 w-[210px] place-content-center bg-[#F4F5F6] pl-6 font-semibold">첨부파일</h3>
                <div className="flex items-center px-[10px]">
                    <FormImgFile name="file" isPreview={false} hasDiscription={false} />
                </div>
            </section>

            <section className="mt-5 flex border-t border-t-[#1E2124] text-[15px]">
                <h3 className="h-auto w-[210px] place-content-center bg-[#ECF2FE] pl-6 font-semibold">설명</h3>
                <ul className="flex list-disc flex-col gap-[10px] p-[10px_45px]">
                    <li>
                        업로드 하는 엑셀파일은 반드시 다운로드 파일을 기준으로 작성해 주셔야합니다. <span className="cursor-pointer font-bold text-[#0B50D0]">[양식 다운로드]</span>
                    </li>
                    <li>용어상태, 표제어 선택, 국문표제어, 용문표제어, 대분류 내용, 날짜, 위원 구분, 위원명은 반드시 기입을 해주셔야 합니다.</li>
                    <li>용어번호가 입력되어 있으면 해당 용어를 수정합니다. (단, 해당 용어번호가 존재하지 않으면 신규 등록합니다.</li>
                    <li>관련어는 용어명 (용어번호(이력번호 제외)) 형식으로 입력합니다. (콤마(,)로 구분, 단, 해당 용어번호가 없을 경우 관련어로 등록되지 않습니다.</li>
                    <li>
                        용어상태, 표제어 선택, 대분류, 소분류, 위원 구분은 반드시 코드파일을 받으신 후 해당 코드명을 입력해 주셔야 합니다.{' '}
                        <span className="cursor-pointer font-bold text-[#0B50D0]">[코드파일 다운로드]</span>
                        <div className="text-[#58616A]">
                            용어상태 : 검토 / 보류 / 삭제 / 선정 / 심의대상 / 심의채택 / 완료 / 완료해제 / 제안 / 제안(개정) / 채택안됨
                            <br />
                            표제어 선택 : 국문 표제어 / 영문 표제어 / 한문 표제어 / 약어
                            <br /> 대분류 : TTA 표준 / 구DB용어 / 그림파일 / 기타 참고 / 시사용어집 / 용어 TF정비결과 / 용아사전 / 용어집 / 전자신문칼럼 / 제안용어
                            <br /> 소분류 : 대분류별 소분류 다름, 코드엑셀파일 참조
                            <br /> 위원 구분 : TTA PG / TC / 협력기관 / TTA용어위원 / 외부 / 관리자 / TTA_표준화 / 집필진 / 용어정비위원
                        </div>
                    </li>
                    <li>날짜는 YYYY-MM-DD 형식 (예시: 2025-04-29)으로 입력합니다.</li>
                    <li>국문표제어, 영문표제어, 한문표제어, 약어는 200자 이내, 비고, 동의어, 추가1, 추가2, 추가3, 추가4, 추가5는 500자 이내, 위원명은 10자 이내로 입력하십시오.</li>
                    <li>
                        추가1 ~ 추가5 는 아래 내용 확인 후 입력하시기 바랍니다.
                        <div className="text-[#58616A]">
                            추가1 : 출처 (사용)
                            <br />
                            추가2 : 용어심의 (사용)
                            <br />
                            추가3 : 구DB용어 (사용)
                            <br />
                            추가4 : 신규 공지 (사용)
                            <br />
                            추가5 : 참고 사항 (사용)
                        </div>
                    </li>
                    <li>이미지 / 첨부파일은 엑셀로 등록하지 못하며 추후 확인 후 수정하셔야합니다.</li>
                </ul>
            </section>
            <BottomSection />
        </>
    );
};

export default FileUpload;
