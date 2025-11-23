import React, { useContext, useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { AuthContext } from "./context/AuthProvider";

function App() {
  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);
  const [userData, setUserData] = useContext(AuthContext);

  useEffect(() => {
    const userLoggedIn = localStorage.getItem("loggedInUserData");
    if (userLoggedIn) {
      const data = JSON.parse(userLoggedIn);
      setUser(data.role);
      setLoggedInUserData(data);
    }
  }, []);

  const handleLogin = (email, password) => {
    // Admin login
    if (email === "manish@gmail.com" && password === "123") {
      const adminUser = {
        id: 1,
        email,
        password,
        role: "admin",
      };

      setUser("admin");
      setLoggedInUserData(adminUser);
      localStorage.setItem("loggedInUserData", JSON.stringify(adminUser));
      return;
    }

    // Employee login
    else if (userData) {
      const employee = userData.find(
        (e) => e.email === email && e.password === password
      );

      if (employee) {
        setUser("employee");
        setLoggedInUserData(employee);

        localStorage.setItem(
          "loggedInUserData",
          JSON.stringify({ ...employee, role: "employee" })
        );
      } else {
        alert("Wrong Credentials");
      }
    }
  };

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ""}
      {user == "admin" ? (
        <AdminDashboard changeUser={setUser} data={loggedInUserData} />
      ) : user == "employee" ? (
        <EmployeeDashboard changeUser={setUser} data={loggedInUserData} />
      ) : null}
    </>
  );
}

export default App;
