import { createSlice } from "@reduxjs/toolkit";

const paymentSlice = createSlice({
  name: "payment",
  initialState: {
    status: null,  
  },
  reducers: {
    setPaymentStatus: (state, action) => {
      state.status = action.payload;
    },
    resetPaymentStatus: (state) => {
      state.status = null;
    },
  },
});

export const { setPaymentStatus, resetPaymentStatus } = paymentSlice.actions;
export default paymentSlice.reducer;
