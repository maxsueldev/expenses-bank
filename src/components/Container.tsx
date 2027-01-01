interface IContainerProps {
  children: React.ReactNode;
}

const Container = ({ children }: IContainerProps) => {
  return (
    <div className="px-6 md:px-8 lg:px-10 mx-auto max-w-7xl">{children}</div>
  );
};

export default Container;
