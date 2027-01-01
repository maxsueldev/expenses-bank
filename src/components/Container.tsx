interface IContainerProps {
  children: React.ReactNode;
}

const Container = ({ children }: IContainerProps) => {
  return <div className="mx-auto max-w-7xl px-6">{children}</div>;
};

export default Container;
