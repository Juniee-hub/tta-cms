import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import FilePicker from '@/components/new_cms/common/FilePicker';

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

// TODO: 실제 사용하는 데이터 연결 필요
const mockData = {
    termNumber: '253320-1',
    state: '제안',
    lemmaChoice: '국문',
    koTitle: '기계 판독 가능 문서',
    enTitle: 'machine-readable document',
    hanCharacterTitle: '機械判腹可能文書',
    abbreviation: '',
    synonym: '기계 판독형 문서, 머신리더블 문서',
    mainCategory: '용어사전',
    subCategory: '컴퓨터',
    content:
        '기계 판독 가능한 구조화된 문서나 문서 형식의 파일 \n\n 기계 판독 가능 문서는 업무 처리가 가능한 구즈와 국제 표준(130 16489)에 따른 신뢰성, 인성, 무결성, 유용성의 특성을 갖고 있다. 따라 서 문서의 내용을 설명(태그 지정)할 수 있고, 각 요소의 의미와 관계가 지정되어 추론이 가능할 뿐 아니라 이해가 용이하다. \n\n 기계판 가능 문서는 주로 W3C의 확장성 마크업 언어(XML: extonalbio Markup Language), 확장성 마크업 스키마 정의 언어(XSD: XML Schema Definition language), 제이슨(JSON: JavaScript Object Notation) 등의 형식을 사용하여 작성한다. 일반적으로 가장 많이 활용되는 PDF(Portable Document Format) 문서의 경우, XML로 만든 문서는 PDF 문서로 변환할 수 있으나, 대부분의 PDF 규격의 문서는 XML 문서 번 환할 수 없어 기계 판 가능 문서로 활용할 수 없다. 그러나 PDF/A-3 규격의 문서는 변환이 가능하여 기계 만족 가능 문서라 할 수 있다. 수기로 작성한 문서도 광 문자 인식(OCR: Optical Character Recognition)으로 컴퓨터가 읽을 수 있는 텍스트로 변환할 수 있다. 그러나 구조화된 데이터 나서 특성을 포함하는 경우와 그렇지 않은 경우에 따라 기계 판 가능 문서일 수도 그렇지 않을 수도 있다.',
    image: '',
    file: '',
    remarks: '',
    relatedTerms: '',
    date: '2024-05-30',
    committee: 'TTA 용어위원 홍길동 / N·A',
    registrationDate: '2024-07-03 13:10.0',
};

const keyMappingData = {
    termNumber: '용어번호',
    state: '상태',
    lemmaChoice: '표제어 선택',
    koTitle: '국문 표제어',
    enTitle: '영문 표제어',
    hanCharacterTitle: '한문 표제어',
    abbreviation: '약어',
    synonym: '동의어',
    mainCategory: '대분류',
    subCategory: '소분류',
    content: '내용',
    image: '이미지',
    file: '첨부파일',
    remarks: '비고',
    relatedTerms: '관련어',
    date: '날짜',
    committee: '위원',
    registrationDate: '등록일',
};

const TermComparisonModalContent = ({ isOpen, onClose }: Props) => {
    return (
        <ModalLayout title="용어 비교" isOpen={isOpen} onClose={onClose}>
            <div className="text-[15px]">
                <div className=" mt-4 border-t border-[#052561]" />
                <section className="flex max-h-[calc(100vh-200px)] w-[1580px] flex-wrap overflow-y-auto">
                    {Object.entries(mockData).map(([key, value]) => {
                        if (key === 'file') {
                            return (
                                <div className="flex w-[1580px] border-b border-[#CDD1D0] *:whitespace-pre-line *:px-6 *:py-[10px]" key={key}>
                                    <h3 className="w-[180px] place-content-center bg-[#ECF2FE] font-semibold text-[#052561]">{keyMappingData[key as keyof typeof keyMappingData]}</h3>
                                    <div className="flex-[1_1_0]">
                                        <FilePicker name="file" isDisabled isDownload isDownloadOnly />
                                    </div>
                                    <div className="flex-[1_1_0]">
                                        <FilePicker name="file" isDisabled isDownload isDownloadOnly />
                                    </div>
                                </div>
                            );
                        }
                        return (
                            <div className="flex w-[1580px] border-b border-[#CDD1D0] *:whitespace-pre-line *:px-6 *:py-[10px]" key={key}>
                                <h3 className="w-[180px] place-content-center bg-[#ECF2FE]  font-semibold text-[#052561]">{keyMappingData[key as keyof typeof keyMappingData]}</h3>
                                {/* 비교 대상 첫번째 용어 */}
                                <p className={`flex-[1_1_0] text-ellipsis font-medium`}>{String(value)}</p>
                                {/* 비교 대상 두번째 용어 */}
                                <p className={`flex-[1_1_0] text-ellipsis font-medium`}>{String(value)}</p>
                            </div>
                        );
                    })}
                </section>
            </div>
        </ModalLayout>
    );
};

export default TermComparisonModalContent;
