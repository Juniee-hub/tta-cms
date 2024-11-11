import ComponentsSubsiteList from '@/components/bulletin-board-management/announcements/components-subsite-list';
import Link from 'next/link';

const IctStandardizationForumPage = () => {
    return (
        <div>
            <ul className="mb-4 flex space-x-2 rtl:space-x-reverse">
                <li>
                    <Link href="/" className="text-primary hover:underline">
                        공지사항 관리
                    </Link>
                </li>
            </ul>

            <div className="panel overflow-x-hidden pt-5">
                <ComponentsSubsiteList title="ICT 표준화 포럼" titleModal="ICT 표준화 포럼 수정" />
            </div>
        </div>
    );
};

export default IctStandardizationForumPage;
