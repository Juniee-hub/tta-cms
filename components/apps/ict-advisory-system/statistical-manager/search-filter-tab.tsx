interface SearchFilterProps {
    onSearch: (filters: any) => void;
    onReset: () => void;
    children: React.ReactNode;
}

const StatisticsSearchFilter = ({ children }: SearchFilterProps) => {

    return (
        <div className="mb-4 flex flex-wrap gap-4">
            <div className="w-full rounded-lg bg-white p-4 shadow-md dark:bg-gray-800">
                <div className="flex flex-col gap-4">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default StatisticsSearchFilter;
