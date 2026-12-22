export default function Sidebar() {
  return (
    <aside className="border text-sm border-black/20 rounded-2xl text-[#6c6c6c] p-6 mx-16 w-full max-w-[250px]">
      <div className="mb-5">
        <span className="text-2xl font-semibold text-merah font-syne leading-none">
          Orviga
        </span>
      </div>
      <ul className="flex flex-col gap-2">
        <li className="flex items-center gap-5 p-1 rounded-lg font-medium ">
          <div className=" flex items-center  rounded-md justify-center h-7 w-7">
            <i className="bi bi-grid text-xl"></i>
          </div>
          Dashboard
        </li>
        <li className="mt-4">
          <span className="text-[#6c6c6c]/60">Create & Inspire</span>
        </li>
        <li className="flex items-center gap-5 p-1 font-medium  rounded-lg border border-black/20 bg-abu-abu/30">
          <div className="border border-black/20 flex items-center bg-white rounded-md justify-center h-7 w-7">
            <i className="bi bi-grid text-xl"></i>
          </div>
          Dashboard
        </li>{" "}
        <li className="flex items-center gap-5 p-1 font-medium  rounded-lg  ">
          <div className=" flex items-center  rounded-md justify-center h-7 w-7">
            <i className="bi bi-grid text-xl"></i>
          </div>
          Dashboard
        </li>
        <li className="flex items-center gap-5 p-1 font-medium  rounded-lg  ">
          <div className=" flex items-center  rounded-md justify-center h-7 w-7">
            <i className="bi bi-grid text-xl"></i>
          </div>
          Dashboard
        </li>
      </ul>
    </aside>
  );
}
