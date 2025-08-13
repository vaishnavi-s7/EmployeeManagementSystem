import React, { useEffect, useState } from "react";
import { setLocalStorage } from "../../utils/localStorage";

const Header = ({ data }) => {
  const [userName, setUserName] = useState("");
  useEffect(() => {
    if (!data) {
      setUserName("admin");
    } else {
      setUserName(data.name);
    }
  },[data]);
  const logOutUser = ()=>{
    localStorage.setItem('loggedInUser','')
    window.location.reload()
  }
  return (
    <div className="flex items-end justify-between">
      <h1 className="text-2xl font-medium text-white">
        Hello <br />
        <span className="text-3xl font-semibold text-white">{userName}👋</span>
      </h1>
      <button className="bg-red-600 text-white px-5 py-2 rounded-sm text-lg font-medium cursor-pointer" onClick={logOutUser}>
        Log out
      </button>
    </div>
  );
};

export default Header;
