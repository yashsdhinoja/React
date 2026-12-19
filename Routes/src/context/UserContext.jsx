import { createContext, useState } from "react";

export const UserContext = createContext()

function UserProvider({children}) {
    const [username, SetUsername] = useState("");

    return(
        <UserContext.Provider value={{ username, SetUsername }}>
            {children}
        </UserContext.Provider>
        
    );
}

export default UserProvider;