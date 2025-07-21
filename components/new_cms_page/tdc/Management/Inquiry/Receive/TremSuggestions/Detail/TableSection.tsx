import FormField from '@/components/new_cms/common/form/FormField';
import DetailTableLayout from '@/components/new_cms/common/table/DetailTableLayout';
import FilePicker from '@/components/new_cms/common/FilePicker';

//TODO: 각 필드 데이터 전달
const TableSection = () => {
    return (
        <DetailTableLayout>
            <FormField label="이름" isFullWidth={false}>
                작성된 이름이 노출됩니다.
            </FormField>
            <FormField label="이메일" isFullWidth={false}>
                작성된 이메일이 노출됩니다.
            </FormField>

            <FormField label="소속" isFullWidth={false}>
                작성된 소속명이 노출됩니다.
            </FormField>
            <FormField label="분야" isFullWidth={false}>
                작성된 분야명이 노출됩니다.
            </FormField>

            <FormField label="대표 표제어">작성된 대표 표제어명이 노출됩니다.</FormField>

            <FormField label="한글 표제어" isRequired>
                작성된 한글 표제어명이 노출됩니다.
            </FormField>

            <FormField label="한문 표제어">작성된 한문 표제어명이 노출됩니다.</FormField>

            <FormField label="영문 표제어" isRequired>
                작성된 영문 표제어명이 노출됩니다.
            </FormField>

            <FormField label="약어">작성된 약어명이 노출됩니다.</FormField>

            <FormField label="제목">작성된 제목이 노출됩니다.</FormField>

            <FormField label="정의 / 해설">작성된 정의 / 해설이 노출됩니다.</FormField>

            <FormField label="비고">작성된 비고 내용이 노출됩니다.</FormField>

            <FormField label="파일첨부">
                <FilePicker name="file" isDisabled selectedFiles={[]} />
            </FormField>
        </DetailTableLayout>
    );
};

export default TableSection;
