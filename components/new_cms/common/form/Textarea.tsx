interface Props {
    placeholder?: string;
    className?: string;
}

const Textarea = ({ placeholder, className }: Props) => {
    return <textarea placeholder={placeholder} className={`flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ${className}`} />;
};

export default Textarea;
