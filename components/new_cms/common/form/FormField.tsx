import FormLabel from './FormLabel';

interface Props {
    label: string;
    labelChildren?: React.ReactNode;
    children: React.ReactNode;
    isFullWidth?: boolean;
    isRequired?: boolean;
    gap?: string;
}

const FormField = ({ label, children, isFullWidth = true, isRequired, gap, labelChildren }: Props) => {
    return (
        <div className={`${isFullWidth ? 'w-full' : 'w-1/2'} flex border-b border-[#CDD1D0] *:min-h-16 *:content-center`}>
            <FormLabel label={label} isRequired={isRequired}>
                {labelChildren}
            </FormLabel>
            <div className={`${gap} flex flex-1 p-[10px]`}>{children}</div>
        </div>
    );
};

export default FormField;
