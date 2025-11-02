import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Input from '@/components/ui/new-cms/Input';
import { DOMESTIC_CONFERENCE } from '@/lib/data/iso/dropdown';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import SubTableSection from '../../SubTableSection';
import BottomSection from './BottomSection';
import { 
    insertContribution, 
    updateContribution, 
    getContributionDetails,
    ContributionLetter,
    ContributionRegistrant
} from '@/services/iso';
import { useToast } from '@/hooks/use-toast';
import { useIsoCmsCommonApi, FileInfo } from '@/components/new_cms_page/iso/common/api';

interface DropdownItemType {
    type: string;
    affiliationField: string;
    character: string;
}

interface Props {
    isCreate: boolean;
    contributionNo?: number;
}

const ContributionArticleDetail = ({ isCreate, contributionNo }: Props) => {
    const router = useRouter();
    const pathname = usePathname();
    const { toast } = useToast();
    const { getFileList } = useIsoCmsCommonApi();
    const [isLoading, setIsLoading] = useState(false);
    
    const pathParts = pathname.split('/');
    const meetingNo = pathParts[pathParts.length - 1];
    
    const [dropdownItems, setDropdownItems] = useState<DropdownItemType>({
        type: '선택',
        affiliationField: '선택',
        character: '선택',
    });
    
    const [formData, setFormData] = useState({
        contributionArticleName: '',
        contributionArticleContent: '',
        contributionArticleCount: '',
    });

    const [registrants, setRegistrants] = useState<ContributionRegistrant[]>([]);
    const [fileList, setFileList] = useState<FileInfo[]>([]);

    // 파일 목록 조회
    const fetchFileList = async () => {
        if (isCreate || !contributionNo) return;
        
        try {
            const result = await getFileList({
                groupId: '1', // TODO: 실제 그룹 ID로 교체 필요
                fileId: String(contributionNo),
            });
            if (result.files) {
                setFileList(result.files);
            }
        } catch (error) {
            console.error('파일 목록 조회 실패:', error);
        }
    };

    // 수정 모드일 때 기고서 정보 조회
    useEffect(() => {
        if (!isCreate && contributionNo) {
            fetchContributionDetails();
            fetchFileList();
        }
    }, [contributionNo, isCreate]);

    const fetchContributionDetails = async () => {
        if (!contributionNo) return;
        
        setIsLoading(true);
        try {
            const response = await getContributionDetails(contributionNo);
            if (response.status === 200 && response.result) {
                const data = response.result;
                setFormData({
                    contributionArticleName: data.ctbNameKor || '',
                    contributionArticleContent: '',
                    contributionArticleCount: String(data.ctbOrder || ''),
                });
                setDropdownItems({
                    type: data.ctbType || '선택',
                    affiliationField: data.ctbField || '선택',
                    character: data.ctbNature || '선택',
                });
                if (data.registrants) {
                    setRegistrants(data.registrants);
                }
            }
        } catch (error) {
            console.error('기고서 정보 조회 실패:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        setIsLoading(true);
        try {
            const contributionData: ContributionLetter = {
                no: contributionNo,
                tbCbConfRef: Number(meetingNo),
                tbExpCmtRef: 101, // TODO: 실제 값으로 변경 필요
                ctbType: dropdownItems.type === '선택' ? 'A' : dropdownItems.type,
                ctbGubun: 'A',
                ctbNameKor: formData.contributionArticleName,
                ctbNameEng: formData.contributionArticleName,
                ctbOrder: Number(formData.contributionArticleCount) || 1,
                submitDate: new Date().toISOString().split('T')[0],
                ctbField: dropdownItems.affiliationField === '선택' ? 'B' : dropdownItems.affiliationField,
                ctbNature: dropdownItems.character === '선택' ? 'C' : dropdownItems.character,
                registrants: registrants.length > 0 ? registrants : undefined,
            };

            const response = isCreate 
                ? await insertContribution(contributionData)
                : await updateContribution(contributionData);
            
            if (response.status === 200) {
                toast({
                    title: '성공',
                    description: response.result.resultMsg || `기고서가 ${isCreate ? '등록' : '수정'}되었습니다.`,
                });
                router.back();
            }
        } catch (error) {
            console.error(`기고서 ${isCreate ? '등록' : '수정'} 실패:`, error);
            toast({
                title: '오류',
                description: `기고서 ${isCreate ? '등록' : '수정'} 중 오류가 발생했습니다.`,
                variant: 'destructive',
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <SubTitle>기고서 정보</SubTitle>
            <form className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
                <FormField label="회의명">[자동완성]</FormField>
                <FormField label="기고서명">
                    <Input 
                        name="contributionArticleName" 
                        placeholder="" 
                        className="w-[520px]" 
                        value={formData.contributionArticleName}
                        onChange={(e) => setFormData({ ...formData, contributionArticleName: e.target.value })}
                    />
                </FormField>
                <FormField label="제출일">[자동완성]</FormField>
                <FormField label="주요내용">
                    <Input 
                        name="contributionArticleContent" 
                        placeholder="" 
                        className="w-[520px]" 
                        value={formData.contributionArticleContent}
                        onChange={(e) => setFormData({ ...formData, contributionArticleContent: e.target.value })}
                    />
                </FormField>
                <FormField label="기고서 N문서">
                    <Input 
                        name="contributionArticleCount" 
                        placeholder="" 
                        className="w-[520px]" 
                        value={formData.contributionArticleCount}
                        onChange={(e) => setFormData({ ...formData, contributionArticleCount: e.target.value })}
                    />
                </FormField>
                <FormField label="기고서 소속 분야">
                    <Dropdown
                        label={dropdownItems.affiliationField}
                        items={DOMESTIC_CONFERENCE.CONTRIBUTION_ARTICLE_AFFILIATION_FIELD}
                        currentValue={dropdownItems.affiliationField}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, affiliationField: value })}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="기고서 종류">
                    <Dropdown
                        label={dropdownItems.type}
                        items={DOMESTIC_CONFERENCE.CONTRIBUTION_ARTICLE_TYPE}
                        currentValue={dropdownItems.type}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, type: value })}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="기고서 성격">
                    <Dropdown
                        label={dropdownItems.character}
                        items={DOMESTIC_CONFERENCE.CONTRIBUTION_ARTICLE_CHARACTER}
                        currentValue={dropdownItems.character}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, character: value })}
                        width="w-[520px]"
                    />
                </FormField>
            </form>

            <SubTableSection type="contributionFile" title="기고서 파일" />
            <SubTableSection type="contributionRegistrant" title="기고서 등록자" />
            <BottomSection isCreate={isCreate} contributionNo={contributionNo} />
        </>
    );
};

export default ContributionArticleDetail;
