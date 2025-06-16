import Title from '@/components/ui/new-cms/Title';

const AboutLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div>
            <Title>About 3GPP</Title>
            {children}
        </div>
    );
};

export default AboutLayout;
