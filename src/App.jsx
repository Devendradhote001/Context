import React, { useContext, useEffect, useState } from "react";
import RegisterForm from "./components/RegisterForm";
import LoginForm from "./components/LoginForm";
import { MyStore } from "./Context/MyContext";

const App = () => {
  let { usersData, toggle } = useContext(MyStore);
  console.log("store ka saamaan in app->", usersData);

  return (
    <div className="p-4">
      <h1>Users</h1>
      {toggle ? <LoginForm /> : <RegisterForm />}
      {/* userCard */}
      <div>
        {usersData.map((val) => <h1>Name :- {val.username}</h1>)}
      </div>
    </div>
  );
};

export default App;
