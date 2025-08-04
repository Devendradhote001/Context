import { createContext, useState } from "react";

export const MyStore = createContext();

export const MyContextProvider = ({ children }) => {
  const [usersData, setUsersData] = useState(
    () => JSON.parse(localStorage.getItem("users")) || []
  );

  const [toggle, setToggle] = useState(false);

  return (
    <MyStore.Provider value={{ usersData, setUsersData, setToggle, toggle }}>
      {children}
    </MyStore.Provider>
  );
};
