import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';
import BottomSection from './BottomSection';

const InquiryServiceDetail = () => {
    //TODO: id에 따른 데이터 불러온 후 데이터 전달
    return (
        <>
            <Title>문의 관리</Title>
            <FormSection>
                <BottomSection />
            </FormSection>
        </>
    );
};

export default InquiryServiceDetail;
