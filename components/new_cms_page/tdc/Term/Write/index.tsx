'use client';
import Title from '@/components/ui/new-cms/Title';
// import FormSection from './FormSection';
import FormSection from '../List/Detail/FormSection';

//TODO: 기획 상 분리되어 컴포넌트를 분리했지만 List Detail 페이지와 동일한 형태로 구현되어 있어 추후 필요시 통합
const TermWrite = () => {
    const createState = 'create';
    return (
        <>
            <Title>용어 집필</Title>
            <FormSection state={createState} />
        </>
    );
};

export default TermWrite;
