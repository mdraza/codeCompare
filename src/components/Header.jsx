import DarkModeToggle from "./DarkModeToggle";

const Header = () => {
  return (
    <div className="w-100 py-2 md:py-3 bg-[#1e293b] dark:bg-[#1e1e1e] px-[10px] md:px-[20px] flex justify-between items-center flex-col md:flex-row gap-2">
      <h2 className="text-xl md:text-2xl text-white ">
        <span className="font-semibold">CodeCompare</span> -{" "}
        <small className="font-normal">Find the difference</small>
      </h2>
      <DarkModeToggle />
    </div>
  );
};

export default Header;
