interface Props {
    children: React.ReactNode;
}

const Title = ({ children }: Props) => {
    return <h1 className="self-stretch text-2xl font-semibold">{children}</h1>;
};

export default Title;
