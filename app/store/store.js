import { configureStore } from "@reduxjs/toolkit";
import usersReducer, { fetchUsers } from "../../redux/manageUsers";

const store = configureStore({
  reducer: {
    users: usersReducer,
  },
});

store.dispatch(fetchUsers());
export default store;
