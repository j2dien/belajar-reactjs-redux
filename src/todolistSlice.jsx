import { createSlice } from "@reduxjs/toolkit";

let id = 0;

export const todolistSlice = createSlice({
  name: "todolist",
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      const { name } = action.payload;
      state.push({
        id: id++,
        name,
      });
    },
    removeTodo: (state, action) => {
      const { id } = action.payload;
      const index = state.findIndex((todo) => todo.id === id);
      if (index !== -1) {
        state.splice(index, 1);
      }
    },
    updateTodo: (state, action) => {
      const { id, name } = action.payload;
      const todo = state.find((todo) => todo.id === id);
      if (todo) {
        todo.name = name;
      }
    },
  },
    selectors: {
        getTodo: (state, id) => {
            return state.find((todo) => todo.id === id)
        }
  },
});

export const { addTodo, removeTodo, updateTodo } = todolistSlice.actions;

export const { getTodo } = todolistSlice.selectors;
