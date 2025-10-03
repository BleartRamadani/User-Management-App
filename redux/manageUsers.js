import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await response.json();
  return data;
});

const usersSlice = createSlice({
  name: "users",
  initialState: {
    list: [],
  },
  reducers: {
    addUser: (state, action) => {
      const newId = Math.max(...state.list.map((u) => u.id)) + 1;

      const newObj = {
        id: newId,
        ...action.payload,
      };
      state.list = [newObj, ...state.list];
    },
    removeUser: (state, action) => {
      state.list = state.list.filter((user) => user.id !== action.payload);
    },
    updateUser: (state, action) => {
      const userToUpdate = state.list.findIndex(
        (user) => user.id === action.payload.id
      );

      if (userToUpdate !== -1) {
        state.list[userToUpdate] = action.payload;
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchUsers.fulfilled, (state, action) => {
      state.list = action.payload;
    });
  },
});

export const { addUser, removeUser, updateUser } = usersSlice.actions;

export default usersSlice.reducer;
