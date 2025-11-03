import { INCREMENT, DECREMENT, RESET } from "../actions/actionTypes";

const initialState = {
    count : 0
};

const counter = (state = initialState, action) => {
  switch (action.type) {
    case INCREMENT: {
      return  {count : state.count + 1};
    }
    case DECREMENT: {
      return {count : state.count === 0 ? 0 : state.count - 1};
    }
    case RESET: {
      return {count : state.count = 0};
    }
    default:
      return {count :state.count};
  }
};

export default counter;
