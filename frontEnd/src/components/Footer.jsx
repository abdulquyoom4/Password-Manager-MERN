import React from "react";

const Footer = () => {
  return (
    <>
      <div className="bg-slate-950 border-t border-emerald-900 h-10 flex justify-between items-center">
        <span className="text-white">
          Developed by{" "}
          <span className="font-bold text-green-400">Abdul Quyoom</span> with ♥
        </span>
        <div className="links flex gap-2 items-center pr-10">

          <a href="https://www.linkedin.com/in/abdul-quyoom-50337b33a/"
          className="hover:bg-green-800 rounded-full p-1 hover:scale-110 transition group" >
            <img
              className="w-6 invert group-hover:w-6.5"
              src="/images/linkedin.svg"
              alt=""
            />
          </a>
          <a href="https://github.com/abdulquyoom4"  className="hover:bg-green-800 rounded-full p-1/2 hover:scale-110 transition group" >
            <img
              className="w-8 group-hover:w-8.5"
              src="/images/github.svg"
              alt=""
            />
          </a>
        </div>
      </div>
    </>
  );
};

export default Footer;
