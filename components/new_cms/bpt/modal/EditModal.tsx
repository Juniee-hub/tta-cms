import TitleCellD from '../table/tableD/TitleCellD';
import Content from '../table/tableC/Content';
import DatePicker from '@/components/new_cms/common/datepicker/DatePicker';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { useState } from 'react';

interface Props {
    onClose: () => void;
    onSendMail: () => void;
}

const EditModal = ({ onClose, onSendMail }: Props) => {
    const [formData, setFormData] = useState({
        vote: '',
        fee: '',
        qualification: '',
        withdrawal: '',
        expulsion: '',
        mail: '',
    });

    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue === '' ? label : currentValue}`;
    };

    const onChangeFormData = (key: string, value: string) => {
        setFormData((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const DROPDOWN_ITEMS_CONDITION_vote = ['투표권 있음', '투표권 상실'];
    const DROPDOWN_ITEMS_CONDITION_fee = ['유예신청안함', '유예신청'];
    const DROPDOWN_ITEMS_CONDITION_qualification = ['자격있음', '자격정지'];
    const DROPDOWN_ITEMS_CONDITION_withdrawal = ['미적용', '적용'];
    const DROPDOWN_ITEMS_CONDITION_expulsion = ['미적용', '적용'];
    const DROPDOWN_ITEMS_CONDITION_mail = ['미발송', '발송'];

    const onSaveStatus = () => {
        const isConfirmed = window.confirm('저장 하시겠습니까?');
        if (isConfirmed) {
            //TODO: 메일 발송에서 ‘발송’ 선택 시 데이터 저장 후 메일 발송 팝업창 표출
        }
    };

    const onResetData = () => {
        setFormData({
            vote: '',
            fee: '',
            qualification: '',
            withdrawal: '',
            expulsion: '',
            mail: '',
        });
    };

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
                    <div className="flex h-[60px] w-[490px] grow  items-center self-stretch bg-white p-2.5">
                        <Dropdown
                            label={labelHandler('선택', formData.vote)}
                            items={DROPDOWN_ITEMS_CONDITION_vote}
                            currentValue={formData.vote}
                            onChangeValue={(val) => onChangeFormData('vote', val)}
                        />
                    </div>
                </div>
                <div className="grid grid-cols-[180px_1fr] border-b border-solid border-[#cdd1d0]">
                    <TitleCellD title="분담금 납부 유예신청" />
                    <div className="flex h-[60px] w-[490px] grow  items-center self-stretch bg-white p-2.5">
                        <Dropdown label={labelHandler('선택', formData.fee)} items={DROPDOWN_ITEMS_CONDITION_fee} currentValue={formData.fee} onChangeValue={(val) => onChangeFormData('fee', val)} />
                    </div>
                </div>
                <div className="grid grid-cols-[180px_1fr] border-b border-solid border-[#cdd1d0]">
                    <TitleCellD title="자격" />
                    <div className="flex h-[60px] w-[490px] grow  items-center self-stretch bg-white p-2.5">
                        <Dropdown
                            label={labelHandler('선택', formData.qualification)}
                            items={DROPDOWN_ITEMS_CONDITION_qualification}
                            currentValue={formData.qualification}
                            onChangeValue={(val) => onChangeFormData('qualification', val)}
                        />
                    </div>
                </div>
                <div className="grid grid-cols-[180px_1fr] border-b border-solid border-[#cdd1d0]">
                    <TitleCellD title="탈퇴" />
                    <div className="flex h-[60px] w-[490px] grow  items-center self-stretch bg-white p-2.5">
                        <Dropdown
                            label={labelHandler('선택', formData.withdrawal)}
                            items={DROPDOWN_ITEMS_CONDITION_withdrawal}
                            currentValue={formData.withdrawal}
                            onChangeValue={(val) => onChangeFormData('withdrawal', val)}
                        />{' '}
                    </div>
                </div>
                <div className="grid grid-cols-[180px_1fr] border-b border-solid border-[#cdd1d0]">
                    <TitleCellD title="제명" />
                    <div className="flex h-[60px] w-[490px] grow  items-center self-stretch bg-white p-2.5">
                        <Dropdown
                            label={labelHandler('선택', formData.expulsion)}
                            items={DROPDOWN_ITEMS_CONDITION_expulsion}
                            currentValue={formData.expulsion}
                            onChangeValue={(val) => onChangeFormData('expulsion', val)}
                        />{' '}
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
                    <div className="flex h-[60px] w-[490px] grow  items-center self-stretch bg-white p-2.5">
                        <Dropdown
                            label={labelHandler('선택', formData.mail)}
                            items={DROPDOWN_ITEMS_CONDITION_mail}
                            currentValue={formData.mail}
                            onChangeValue={(val) => onChangeFormData('mail', val)}
                        />{' '}
                    </div>
                </div>
            </div>
            <div className="mt-[24px] flex items-center justify-center gap-2.5 self-stretch">
                <Button width="w-[140px]" fontWeight="bold" variant="default" onClick={onClose}>
                    닫기
                </Button>
                <Button width="w-[140px]" fontWeight="bold" variant="blue" onClick={onResetData}>
                    초기화
                </Button>
                <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={onSaveStatus}>
                    저장
                </Button>
            </div>
        </div>
    );
};

export default EditModal;
