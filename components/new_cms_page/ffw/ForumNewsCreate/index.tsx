import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';
import BottomSection from './BottomSection';

const ForumNewsCreate = () => {
    //TODO: id에 따른 데이터 불러온 후 데이터 전달
    return (
        <>
            <Title>포럼 소식 등록</Title>
            <FormSection defaultCategory="행사" defaultLocation="국내">
                <BottomSection />
            </FormSection>
        </>
    );
};

export default ForumNewsCreate;
