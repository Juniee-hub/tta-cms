import Button from '@/components/ui/new-cms/Button';
import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';

const ContentSection = () => {
    return (
        <section>
            <div className="mt-6 flex items-center justify-between self-stretch">
                <h3 className="text-lg font-semibold">통계관리</h3>
                <div className="flex gap-3">
                    <Button leftIcon={<NewCmsIconExcel />} width="w-[120px]" fontWeight="bold">
                        엑셀 업로드
                    </Button>
                </div>
            </div>
            <div className="mt-4 flex h-[672px] items-center justify-center border-t border-[#052561] bg-[#ECF2FE] font-bold text-[#052561]">업로드한 엑셀에 따른 내용표출</div>
        </section>
    );
};

export default ContentSection;
