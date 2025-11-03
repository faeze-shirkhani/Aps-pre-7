import { createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({
  name: "product",
  initialState: [],
  reducers: {
    Add_PLANT: (state, action) => {
      const { id } = action.payload;
      const product = state.find((s) => s.id === id);

      if (!product) {
        state.push({ ...action.payload, quantity: 1 });
      }
    },
    INCREASE_PLANT: (state, action) => {
      const { id } = action.payload;
      const product = state.find((s) => s.id === id);

      if (product && product.quantity >= 1) {
        product.quantity++;
      }
    },
    REMOVE_PLANT: (state, action) => {
      const { id } = action.payload;
      return state.filter((s) => s.id !== id);
    },
  },
});

// const productSlice = createSlice({
//   name: "product",
//   initialState: [],
//   reducers: {
//     Add_PLANT: (state, action) => {
//       const { id } = action.payload;
//       const product = state.find((s) => s.id === id);

//       if (product && product.quantity >= 1) {
//         product.quantity++;
//       } else {
//         state.push({ ...action.payload, quantity: 1 });
//       }
//     },
//     REMOVE_PLANT: (state, action) => {
//       const { id } = action.payload;
//       return state.filter((s) => s.id !== id);
//     },
//   },
// });

export default productSlice.reducer;

export const { Add_PLANT, INCREASE_PLANT, REMOVE_PLANT } = productSlice.actions;
