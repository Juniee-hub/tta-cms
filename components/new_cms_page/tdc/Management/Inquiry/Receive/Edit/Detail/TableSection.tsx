import FormField from '@/components/new_cms/common/form/FormField';
import DetailTableLayout from '@/components/new_cms/common/table/DetailTableLayout';

//TODO: 각 필드 데이터 전달
const TableSection = () => {
    return (
        <DetailTableLayout>
            <FormField label="제목">작성된 제목이 노출됩니다.</FormField>
            <FormField label="이름">작성된 이름이 노출됩니다.</FormField>
            <FormField label="이메일">작성된 이메일이 노출됩니다.</FormField>
            <FormField label="소속">작성된 소속이 노출됩니다.</FormField>
            <FormField label="전화번호">작성된 전화번호가 노출됩니다.</FormField>
            <FormField label="문의 내용" className="min-h-48">
                작성된 문의 내용이 노출됩니다.
            </FormField>
            <FormField label="수정문의 용어">작성된 수정문의 용어 내용이 노출됩니다.</FormField>
        </DetailTableLayout>
    );
};

export default TableSection;
