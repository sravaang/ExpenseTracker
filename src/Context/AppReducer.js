export default function AppReducer(state, action) {
  switch (action.type) {
    case "delete":
      return {
        ...state,
        transactions: state.transactions.filter(
          (items) => items.id !== action.payload,
        ),
      };
    case "add":
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };
    default:
      return state;
  }
}
