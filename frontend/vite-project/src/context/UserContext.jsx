import { useState } from "react";
import UserDataContext from "./UserDataContext.js";

function UserProvider({ children }) {
  const [userData, setUserData] = useState(null);

  return (
    <UserDataContext.Provider value={{ userData, setUserData }}>
      {children}
    </UserDataContext.Provider>
  );
}

export default UserProvider;
