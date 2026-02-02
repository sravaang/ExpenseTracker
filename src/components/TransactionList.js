import { useContext } from "react";
import { GlobalContext } from "../Context/globalState";
import TransactionItem from "./TransactionItem";
function TransactionList() {
  const { transactions } = useContext(GlobalContext);
  return (
    <>
      <h3>History</h3>
      <ul className="list">
        {transactions.map((item) => (
          <TransactionItem item={item} key={item.id} />
        ))}
      </ul>
    </>
  );
}

export default TransactionList;
