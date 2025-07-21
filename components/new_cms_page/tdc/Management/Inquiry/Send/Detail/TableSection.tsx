import FormField from '@/components/new_cms/common/form/FormField';
import DetailTableLayout from '@/components/new_cms/common/table/DetailTableLayout';
import FilePicker from '@/components/new_cms/common/FilePicker';

//TODO: 각 필드 데이터 전달
const TableSection = () => {
    return (
        <DetailTableLayout>
            <FormField label="수신인">이메일</FormField>
            <FormField label="발신인">YYYY-MM-DD HH:MM:DD</FormField>
            <FormField label="제목">제목명</FormField>
            <FormField label="문의 내용">사용자의 문의 내용</FormField>
            <FormField label="내용">내용</FormField>
            <FormField label="첨부파일">
                <FilePicker name="file" isDisabled selectedFiles={[]} />
            </FormField>
        </DetailTableLayout>
    );
};

export default TableSection;
