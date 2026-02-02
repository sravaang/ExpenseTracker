import { createContext, useReducer } from "react";
import AppReducer from "./AppReducer";

// const dummyTransactions = [
//   { id: 1, text: 'Flower', amount: -20 },
//   { id: 2, text: 'Salary', amount: 300 },
//   { id: 3, text: 'Book', amount: -10 },
//   { id: 4, text: 'Camera', amount: 150 }
// ];
//initalState
const initialState = {
  transactions: [],
};

//created a context
export const GlobalContext = createContext(initialState);

//actions

//Provided component

export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, initialState);

  function deleteTransactions(id) {
    dispatch({ type: "delete", payload: id });
  }

  function addTransactions(data) {
    dispatch({ type: "add", payload: data });
  }
  return (
    <GlobalContext.Provider
      value={{
        transactions: state.transactions,
        deleteTransactions,
        addTransactions,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};
