import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

// TODO: 실제 사용하는 데이터 연결 필요
const termFrontMockData = {
    termNumber: '253320-1',
    state: '제안',
    registrationDate: '2024-07-03',
    link: '/word/dataView.do?word=253320',
    koTitle: '보안강화 사이버 보안',
    hanCharacterTitle: '',
    enTitle: '',
    abbreviation: '',
    synonym: '',
    mainCategory: '제안용어',
    subCategory: '',
};

const termBackMockData = {
    remarks: '',
    date: '2024-07-03',
    committee: '관리자 자동발굴',
    source: '보안 강화 사이버 보안',
    termDeliberation: '',
    oldDBTerm: '',
    newNotice: '',
    reference: '',
};

const keyMappingData = {
    termNumber: '용어번호(*)',
    state: '상태',
    registrationDate: '등록일',
    link: '사용자 링크',
    koTitle: '국문 표제어(대표)(*)',
    hanCharacterTitle: '한자 표제어(*)',
    enTitle: '영문 표제어(*)',
    abbreviation: '약어(*)',
    synonym: '동의어(*)',
    mainCategory: '대분류(*)',
    subCategory: '소분류',
    remarks: '비고',
    date: '등록일',
    committee: '위원',
    source: '출처(*)',
    termDeliberation: '용어심의',
    oldDBTerm: '구DB용어',
    newNotice: '신규공지',
    reference: '참고사항(*)',
};

const TermInfoModalContent = ({ isOpen, onClose }: Props) => {
    const halfLineDatas = ['termNumber', 'state', 'registrationDate', 'link', 'mainCategory', 'subCategory', 'date', 'committee'];

    return (
        <ModalLayout title="용어 조회" isOpen={isOpen} onClose={onClose}>
            <div className="max-h-[calc(100vh-200px)] overflow-y-auto text-[15px]">
                <h3 className="font-semibold text-[#052561]">(*) 서비스 화면에 표시하는 항목</h3>

                <div className=" mt-4 border-t border-[#052561]" />
                <section className="flex w-[1200px] flex-wrap">
                    {Object.entries(termFrontMockData).map(([key, value]) => (
                        <div className="flex border-b border-[#CDD1D0] *:px-6 *:py-[10px]" key={key}>
                            <h3 className="w-[180px] bg-[#ECF2FE] font-semibold text-[#052561]">{keyMappingData[key as keyof typeof keyMappingData]}</h3>
                            <p className={`${halfLineDatas.includes(key) ? 'w-[420px]' : 'w-[1020px]'} text-ellipsis font-medium`}>{String(value)}</p>
                        </div>
                    ))}
                </section>

                <p className="py-6 text-center">
                    [TTA_ITWORLD] 보안 강화 사이버 보안 강화는 모든 기업의 최우선 과제이며, 네트워크 디지털 트윈은 다양한 방식으로 IT 인프라의 보안 태세를 개선할 수 있다.
                </p>

                <div className=" mt-4 border-t border-[#052561]" />
                <section className="flex w-[1200px] flex-wrap">
                    {Object.entries(termBackMockData).map(([key, value]) => (
                        <div className="flex border-b border-[#CDD1D0] *:px-6 *:py-[10px]" key={key}>
                            <h3 className="w-[180px] bg-[#ECF2FE] font-semibold text-[#052561]">{keyMappingData[key as keyof typeof keyMappingData]}</h3>
                            <p className={`${halfLineDatas.includes(key) ? 'w-[420px]' : 'w-[1020px]'} text-ellipsis font-medium`}>{String(value)}</p>
                        </div>
                    ))}
                </section>

                <section className="my-6">
                    <div className="border-t border-[#052561]" />
                    <div className="flex border-b border-[#CDD1D0] *:py-[10px]">
                        <h3 className="flex w-[180px] items-center justify-center bg-[#F4F5F6] font-semibold">의견</h3>
                        <div className="flex w-[1020px] items-center gap-[10px] px-[10px]">
                            <Input name="opinion" />
                            <Button width="w-[74px]" variant="navy" fontWeight="bold">
                                등록
                            </Button>
                        </div>
                    </div>
                </section>

                <section className="flex justify-center">
                    {/* TODO: 수정 버튼 클릭 시 수정 페이지 이동 */}
                    <LinkButton width="w-[108px]" variant="navy" href="/" fontWeight="bold">
                        수정
                    </LinkButton>
                </section>
            </div>
        </ModalLayout>
    );
};

export default TermInfoModalContent;
