import React from "react";
import { configureStore, createSlice } from "@reduxjs/toolkit";
import { Provider, useSelector, useDispatch } from "react-redux";

const initialState = {
  person: [
    { id: 1, name: "John Doe", age: 30 },
    { id: 2, name: "Jane Smith", age: 25 }
  ]
}

const personSlice = createSlice({
  name: "person",
  initialState,
  reducers: {
    getAllPersons: (state) => {
      return state.person;
    }
  }
});

const { getAllPersons } = personSlice.actions;

const store = configureStore({
  reducer: {
    personReducer: personSlice.reducer
  }
})

export function StoreProvider({children}) {
  return (
    <Provider store={store}>
      {children}
    </Provider>
  )
}

export function useStore() {
  const person = useSelector((state) => state.personReducer.person)
  const dispatch = useDispatch();

  return {
    person,
    getAllPersons: () => dispatch(getAllPersons())
  }
}