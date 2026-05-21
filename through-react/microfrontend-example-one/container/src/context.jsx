import React, { createContext, useContext, useState } from "react";

const initialData = {
    count: 0
};

export const ParentContext = createContext(initialData);


export const ParentContextProvider = ({ children }) => {
    const [state, setState] = useState(initialData);

    const handleInc = () => {
        setState((prev) => ({
            ...prev,
            count: prev.count + 1  // ✅ Object ko properly update karo
        }));
    };

    const handleDec = () => {
        setState((prev) => ({
            ...prev,
            count: prev.count - 1
        }));
    };

    const resetCount = () => {
        setState(initialData);
    };

    return (
        <ParentContext.Provider value={{
            state,          // ✅ State as object
            handleInc,
            handleDec,
            resetCount
        }}>
            {children}
        </ParentContext.Provider>
    );
};

export const useParentContext = () => {
    return useContext(ParentContext);
}