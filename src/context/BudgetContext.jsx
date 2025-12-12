import { useState } from "react";
import { createContext, useContext } from "react";

const BudgetContext = createContext();

function BudgetProvider ({children}) {
    const [budgetMode, setBudgetMode] = useState(false);

    return (
        <BudgetContext.Provider value={{budgetMode, setBudgetMode}}>
            {children}
        </BudgetContext.Provider>
    )
}

function useBudgetProvider()
{
    return useContext(BudgetContext);
}

export {BudgetProvider, useBudgetProvider}