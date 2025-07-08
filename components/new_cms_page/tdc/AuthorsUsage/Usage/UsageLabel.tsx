interface Props {
    title: string;
    description?: string;
    className?: string;
}

const UsageLabel = ({ title, description, className }: Props) => {
    return (
        <section className={`flex h-11 items-center gap-5 bg-[#F4F5F6] p-[10px_20px] text-[15px] ${className}`}>
            <h3 className="font-bold text-[#052561]">{title}</h3>
            <p className="font-medium text-[#6D7882]">{description}</p>
        </section>
    );
};

export default UsageLabel;
