import { TableRowDataType } from './TableSection';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    data: TableRowDataType;
    onClose: () => void;
}

const keyMappingData = {
    name: '기관명',
    position: '직급/직책',
    phone: '연락처',
    email: '이메일',
    note: '비고',
    file: '첨부파일',
};

const mockFile = new File([new Blob(['hello world'], { type: 'image/jpeg' })], '첨부파일.jpg', { type: 'image/jpeg' });
const files = [mockFile, mockFile, mockFile];

// TODO: 현재는 대시보드와 데이터가 달라 임시로 데이터를 추가해놨지만 추후 데이터 조회 api 연결 후 데이터 변경 필요  ex ) 라벨, 변경 전, 변경 후 등
const AffiliationChangeModalContent = ({ data, onClose }: Props) => {
    const { name, position, email } = data;
    const addNoteData = {
        name: name,
        position: position,
        email: email,
        phone: '010-1234-5678',
        note: '작성된 비고 내용이 노출됩니다.',
        file: files,
    };
    const modalData = Object.entries(addNoteData).map(([key, value]) => ({
        label: keyMappingData[key as keyof typeof keyMappingData],
        value: key === 'file' ? '' : String(value),
    }));
    return (
        <>
            <div className=" border-t border-[#052561]" />
            <div className="flex h-12 w-full bg-[#ECF2FE]">
                <div className="w-[180px]" />
                <div className="flex flex-[1_0_0] items-center justify-center  text-center text-[15px] font-bold *:flex-[1_0_0] *:px-5">
                    <h2>변경 전</h2>
                    <h2>변경 후</h2>
                </div>
            </div>
            {modalData.map(({ label, value }) => (
                <div className="flex border-b border-[#CDD1D0] text-[15px] *:px-6 *:py-[10px]" key={label}>
                    <h3 className="w-[180px] bg-[#D8E5FD] font-semibold text-[#052561]">{label}</h3>
                    {label !== '첨부파일' ? (
                        <p className="flex-[1_0_0] font-medium">{String(value)}</p>
                    ) : (
                        <div className="w-[520px]">
                            <FilePicker name="files" isDisabled selectedFiles={files} hasPickerButton={false} isDownloadOnly isDownload className="*:w-fullll w-[230px]" />
                        </div>
                    )}
                    {label !== '비고' && label !== '첨부파일' && <p className="flex-[1_0_0] font-medium">{String(value)}</p>}
                </div>
            ))}
            <div className="flex justify-center pt-6">
                <Button width="w-[108px]" fontWeight="bold" onClick={onClose}>
                    닫기
                </Button>
            </div>
        </>
    );
};

export default AffiliationChangeModalContent;
