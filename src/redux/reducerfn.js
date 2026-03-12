import initialState from "./initialState";

export default function reducerfn(state = initialState, action) {
  switch (action.type) {
    case "add-cart":
      return {
        ...state,
        addedProducts: [
          ...state.addedProducts,
          {
            ...action.payload,
          },
        ],
      };
    case "remove-cart":
      return {};

    default:
      return state;
  }
}
