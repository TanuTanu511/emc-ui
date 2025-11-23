import React from "react";

function Header(props) {
  const handleLogOut = () => {
    localStorage.setItem("userLoggedIn", "");
    props.changeUser("");
  };

  return (
    <div className="flex items-end justify-between">
      <h1 className="text-xl font-medium">
        Hello <br />
        <span className="text-3xl font-semibold">
             {props.data.role === "admin" ? "Admin" : (props.data.firstname) } 👋
        </span>
      </h1>
      <button
        className="bg-[#FFFFE3] text-[#4A4A4A] font-medium py-2 px-3 rounded-xl"
        onClick={handleLogOut}
      >
        Log Out
      </button>
    </div>
  );
}

export default Header;
