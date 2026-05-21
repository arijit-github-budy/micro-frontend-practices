import React, {createContext, useContext, useState } from "react";

const inititialState = {
    count: 0,
};

const ParentContext = createContext(inititialState);

export const ParentContextProvider = ({children}) => {
    const [state, setState] = useState(inititialState);

    const handleIncrement = () => { 
        setState((prevState) => ({
            ...prevState,
            count: prevState.count + 1,
        }));
    }

    const handleDecrement = () => {
        setState((prevState) => ({
            ...prevState,
            count: prevState.count - 1,
        }));
    }  
    
    const handleReset = () => {
        setState(inititialState);
    }

    const contextValue = {
        state,
        handleIncrement,
        handleDecrement,
        handleReset,
    };

    return (
        <ParentContext.Provider value={contextValue}>
            {children}
        </ParentContext.Provider>
    )
}

export const useParentContext = () => {
    return useContext(ParentContext);
}