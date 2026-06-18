import { useReducer } from "react";
import { initialStudents } from "../constants";

function studentReducer(state, action) {
  switch (action.type) {
    case "ADD_STUDENT":
      return [...state, action.payload];
    case "DELETE_STUDENT":
      return state.filter(s => s.id !== action.id);
    case "UPDATE_STUDENT":
      return state.map(s => s.id === action.payload.id ? action.payload : s);
    default:
      return state;
  }
}

export function useStudentReducer() {
  return useReducer(studentReducer, initialStudents);
}
