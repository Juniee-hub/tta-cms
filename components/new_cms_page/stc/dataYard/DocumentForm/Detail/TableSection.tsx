'use client';
import { TitleLeftTable, DataContent } from '@/components/new_cms/stc/table';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import { BottomContainer } from '@/components/new_cms/stc/container';

interface Props {
    relateFormDetail: any
}

export default function TableSection({ relateFormDetail }: Props) {
    const router = useRouter();

    function onClickListButton() {
        router.push('/apps/STC/dataYard/documentForm');
    }

    function onClickModifyButton() {
        router.push(`/apps/STC/dataYard/documentForm/modify?idx=${relateFormDetail.idx || relateFormDetail.pk}`);
    }

    const TABLE_DATA_TOP = [
        {
            title: { width: 'w-[210px]', title: `작성자 ID`, className: `font-semibold` },
            content: <DataContent>{relateFormDetail?.peCode}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `작성자명`, className: `font-semibold` },
            content: <DataContent>{relateFormDetail?.name}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `등록일`, className: `font-semibold` },
            content: <DataContent>{relateFormDetail?.regdate}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `제목`, className: `font-semibold` },
            content: <DataContent>{relateFormDetail?.title}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `표출 여부`, className: `font-semibold` },
            content: <DataContent>{relateFormDetail?.displayYn === 'Y' ? '표출' : '미표출'}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `상단 고정`, className: `font-semibold` },
            content: <DataContent>{relateFormDetail?.topYn === 'Y' ? '고정' : '미고정'}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `첨부파일`, className: `font-semibold` },
            content: <DataContent>{relateFormDetail?.fileName || relateFormDetail?.file_name || relateFormDetail?.attatchFileName || relateFormDetail?.attatch_file_name || '없음'}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `다운로드 수`, className: `font-semibold` },
            content: <DataContent>{relateFormDetail?.downloadCnt || 0}</DataContent>,
        },
    ];

    return (<>
        <TitleLeftTable data={TABLE_DATA_TOP} variant="gray" className="border-t-[1px] border-t-[#1e2124]" />
        <BottomContainer
            variant="buttons"
            buttons={{
                justify: `between`,
                mt: `mt-0`,
                left: (
                    <>
                        <Button width="w-[120px]" variant="default" fontWeight="bold" onClick={onClickListButton}>
                            목록
                        </Button>
                    </>
                ),
                right: (
                    <>
                        <Button width="w-[120px]" variant="navy" fontWeight="bold" onClick={onClickModifyButton}>
                            수정
                        </Button>
                    </>
                ),
            }}
        /></>)
}

