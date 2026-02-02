import { useContext } from "react";
import { GlobalContext } from "../Context/globalState";

function InEx() {
  const { transactions: trans } = useContext(GlobalContext);
  const Income = trans
    .filter((t) => t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const Expense = trans
    .filter((t) => t.amount < 0)
    .reduce((acc, t) => acc + t.amount, 0);

  return (
    <>
      <div className="inc-exp-container">
        <div>
          <h4>Income</h4>
          <p className="money plus">+${Income}</p>
        </div>
        <div>
          <h4>Expense</h4>
          <p className="money minus">-${Expense}</p>
        </div>
      </div>
    </>
  );
}

export default InEx;
