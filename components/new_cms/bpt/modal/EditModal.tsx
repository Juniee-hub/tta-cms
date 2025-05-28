import TitleCellD from '../table/tableD/TitleCellD';
import Content from '../table/tableC/Content';
import Dropdown from '@/components/new_cms/common/form/Dropdown';
import DatePicker from '@/components/new_cms/common/datepicker/DatePicker';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    onClose: () => void;
    onSendMail: () => void;
}

const EditModal = ({ onClose, onSendMail }: Props) => {
    return (
        <div>
            <div className="border-t border-solid border-[#cdd1d0]">
                <div className="grid  grid-cols-[180px_1fr] border-b border-solid border-[#cdd1d0]">
                    <TitleCellD title="업체명" />
                    <div className="flex h-[60px] grow items-center  self-stretch bg-white p-2.5">
                        <Content text="‘업체명’" />
                    </div>
                </div>
                <div className="grid grid-cols-[180px_1fr] border-b border-solid border-[#cdd1d0]">
                    <TitleCellD title="투표권" />
                    <div className="flex grow items-center self-stretch  bg-white p-2.5">
                        <Dropdown
                            width="w-[470px]"
                            height="h-[40px]"
                            selectOptions={[
                                { value: 'option1', label: '선택' },
                                { value: 'option2', label: '투표권 있음' },
                                { value: 'option3', label: '투표권 상실' },
                            ]}
                            defaultSelectValue="option1"
                            onSelectChange={(val) => console.log('Selected:', val)}
                        />
                    </div>
                </div>
                <div className="grid grid-cols-[180px_1fr] border-b border-solid border-[#cdd1d0]">
                    <TitleCellD title="분담금 납부 유예신청" />
                    <div className="flex grow items-center self-stretch  bg-white p-2.5">
                        <Dropdown
                            width="w-[470px]"
                            height="h-[40px]"
                            selectOptions={[
                                { value: 'option1', label: '선택' },
                                { value: 'option2', label: '유예신청안함' },
                                { value: 'option3', label: '유예신청' },
                            ]}
                            defaultSelectValue="option1"
                            onSelectChange={(val) => console.log('Selected:', val)}
                        />
                    </div>
                </div>
                <div className="grid grid-cols-[180px_1fr] border-b border-solid border-[#cdd1d0]">
                    <TitleCellD title="자격" />
                    <div className="flex  h-[60px]  grow items-center self-stretch  bg-white p-2.5">
                        <Dropdown
                            width="w-[470px]"
                            height="h-[40px]"
                            selectOptions={[
                                { value: 'option1', label: '선택' },
                                { value: 'option2', label: '자격있음' },
                                { value: 'option3', label: '자격정지' },
                            ]}
                            defaultSelectValue="option1"
                            onSelectChange={(val) => console.log('Selected:', val)}
                        />
                    </div>
                </div>
                <div className="grid grid-cols-[180px_1fr] border-b border-solid border-[#cdd1d0]">
                    <TitleCellD title="탈퇴" />
                    <div className="flex  h-[60px]  grow items-center self-stretch  bg-white p-2.5">
                        <Dropdown
                            width="w-[470px]"
                            height="h-[40px]"
                            selectOptions={[
                                { value: 'option1', label: '선택' },
                                { value: 'option2', label: '미적용' },
                                { value: 'option3', label: '적용' },
                            ]}
                            defaultSelectValue="option1"
                            onSelectChange={(val) => console.log('Selected:', val)}
                        />
                    </div>
                </div>
                <div className="grid grid-cols-[180px_1fr] border-b border-solid border-[#cdd1d0]">
                    <TitleCellD title="제명" />
                    <div className="flex  h-[60px]  grow items-center self-stretch  bg-white p-2.5">
                        <Dropdown
                            width="w-[470px]"
                            height="h-[40px]"
                            selectOptions={[
                                { value: 'option1', label: '선택' },
                                { value: 'option2', label: '미적용' },
                                { value: 'option3', label: '적용' },
                            ]}
                            defaultSelectValue="option1"
                            onSelectChange={(val) => console.log('Selected:', val)}
                        />
                    </div>
                </div>
                <div className="grid grid-cols-[180px_1fr] border-b border-solid border-[#cdd1d0]">
                    <TitleCellD title="날짜" />
                    <div className="flex  h-[60px]  grow items-center self-stretch  bg-white p-2.5">
                        <DatePicker width={'w-[470px]'} />
                    </div>
                </div>
                <div className="grid grid-cols-[180px_1fr] border-b border-solid border-[#cdd1d0]">
                    <TitleCellD title="메일 발송" />
                    <div className="flex  h-[60px]  grow items-center self-stretch  bg-white p-2.5">
                        <Dropdown
                            width="w-[470px]"
                            height="h-[40px]"
                            selectOptions={[
                                { value: 'option1', label: '선택' },
                                { value: 'option2', label: '발송' },
                                { value: 'option3', label: '미발송' },
                            ]}
                            defaultSelectValue="option1"
                            onSelectChange={(val) => {
                                console.log('Selected:', val);
                                if (val === 'option2') {
                                    onSendMail();
                                }
                            }}
                        />
                    </div>
                </div>
            </div>
            <div className="mt-[24px] flex items-center justify-center gap-2.5 self-stretch">
                <Button width="w-[140px]" fontWeight="bold" variant="default" onClick={onClose}>
                    닫기
                </Button>
                <Button width="w-[140px]" fontWeight="bold" variant="blue">
                    초기화
                </Button>
                <Button width="w-[140px]" fontWeight="bold" variant="navy">
                    저장
                </Button>
            </div>
        </div>
    );
};

export default EditModal;
