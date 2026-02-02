import { useContext } from "react";
import { GlobalContext } from "../Context/globalState";

function TransactionItem({ item }) {
  const { deleteTransactions } = useContext(GlobalContext);
  const sign = item.amount < 0 ? "-" : "+";
  return (
    <li className={`${item.amount > 0 ? "plus" : "minus"}`}>
      {item.text}{" "}
      <span>
        {sign}${Math.abs(item.amount)}
      </span>
      <button
        className="delete-btn"
        onClick={() => {
          deleteTransactions(item.id);
        }}
      >
        x
      </button>
    </li>
  );
}

export default TransactionItem;
