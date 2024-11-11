import ComponentsSubsiteList from '@/components/bulletin-board-management/announcements/components-subsite-list';
import Link from 'next/link';

const InternationalStandardsExpertPage = () => {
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
                <ComponentsSubsiteList title="국제표준전문가" titleModal="국제표준전문가 수정" />
            </div>
        </div>
    );
};

export default InternationalStandardsExpertPage;
