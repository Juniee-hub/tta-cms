import ComponentsQAndAList from '@/components/bulletin-board-management/components-qanda-list';
import Link from 'next/link';

const QAndAPage = () => {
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
                <ComponentsQAndAList />
            </div>
        </div>
    );
};

export default QAndAPage;
