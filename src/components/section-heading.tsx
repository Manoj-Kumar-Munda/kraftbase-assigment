import Heading from "./heading";

interface SectionHeadingProps {
  children: React.ReactNode;
  subTitle: string;
}

const SectionHeader = ({ subTitle, children }: SectionHeadingProps) => {
  return (
    <div className="flex flex-col sm:gap-3 mx-auto w-fit">
      <span className="w-max mx-auto bg-clip-text text-transparent font-bold text-lg bg-linear-[93.66deg] from-gradient-start from-0% to-gradient-end to-[98.87%]">
        {subTitle}
      </span>
      <Heading as="h2" className="text-center text-pretty lg:w-max">
        {children}
      </Heading>
    </div>
  );
};

export default SectionHeader;
