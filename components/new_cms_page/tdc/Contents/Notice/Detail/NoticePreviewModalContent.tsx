import FormFile from '@/components/new_cms/common/form/FormFile';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

//TODO: 실제 데이터 부모에서 전달 필요 ( 데이터 타입 확인 필요 )
const mockData = {
    title: "‘용어로 알아보는 Metaverse' 발간 및 배포 안내(PDF 파일 포함)",
    registerDate: '2024-12-02',
    content: '상세 내용 노출',
    file: {
        name: '첨부파일.pdf',
        size: 1048576,
        type: 'application/pdf',
        lastModified: 1688300000000,
        webkitRelativePath: '',
        arrayBuffer: () => new ArrayBuffer(0),
        bytes: () => new Uint8Array(),
    },
};

const NoticePreviewModalContent = ({ isOpen, onClose }: Props) => {
    return (
        <ModalLayout isOpen={isOpen} onClose={onClose} title="미리보기">
            <section className="w-[1440px] border border-[#E6E8EA] p-6 pt-8">
                <li className="border-b border-[#1E2124] pb-5 text-2xl font-semibold marker:text-[#256EF4]">공지사항</li>

                <div className="flex flex-col gap-5 py-8 text-[17px]">
                    <h1 className="text-2xl font-semibold">{mockData.title}</h1>
                    <h3 className="font-normal text-[#58616A]">
                        <span className="mr-3 font-semibold text-[#0B50D0]">작성일</span> {mockData.registerDate}
                    </h3>
                </div>

                <div className="border-y border-[#CDD1D0] py-10">
                    <p className="flex h-[387px] items-center justify-center bg-[#F4F5F6]">{mockData.content}</p>
                </div>

                <div className="flex items-center border-b border-[#CDD1D0] py-[10px] text-[17px]">
                    <h3 className="w-[210px] pl-6 font-bold">첨부파일</h3>
                    <FormFile name="file" hasDiscription={false} isDownload isPreview selectedFile={[mockData.file as unknown as File]} />
                </div>
            </section>

            <Button width="w-[108px]" fontWeight="bold" className="mt-6 place-self-center" onClick={onClose}>
                닫기
            </Button>
        </ModalLayout>
    );
};

export default NoticePreviewModalContent;
