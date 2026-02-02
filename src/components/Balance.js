import { useContext } from "react";
import { GlobalContext } from "../Context/globalState";

function Balance() {
  const { transactions } = useContext(GlobalContext);

  const amounts = transactions.map((transaction) => transaction.amount);
  const totalamount = amounts.reduce((acc, cur) => acc + cur, 0);

  return (
    <>
      <h4>Your Balance</h4>
      <h1>${totalamount}</h1>
    </>
  );
}

export default Balance;
