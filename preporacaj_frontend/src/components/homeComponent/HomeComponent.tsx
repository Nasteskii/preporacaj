import { FcBinoculars } from "react-icons/fc";

function HomeComponent() {
  return (
    <div className="bg-light-purple w-full">
      <div className="my-36 mx-12 md:mx-36 text-center text-purple">
        <div className="flex flex-nowrap items-center justify-center">
          <FcBinoculars className="w-24 h-24 border-r border-r-gray m-2 p-2" />
          <h1>Recommend</h1>
        </div>
        <hr className="my-10 mx-5 sm:mx-20" />
        <h2 className="text-xl sm:text-3xl">Одберете категорија</h2>
      </div>
    </div>
  );
}

export default HomeComponent;
