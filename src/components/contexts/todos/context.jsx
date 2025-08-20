import { createContext, useReducer } from "react";
import { reducer } from "./reducer";
import { initialState } from "./initialState";
import { addTodo, deleteTodo, editTodo, toggleTodo } from "./action";

export const TodoContext = createContext();

export function TodoProvider({ children }) {
  // const [state, dispatch] = useReducer(리듀서함수, 초기값);
  const [state, dispatch] = useReducer(reducer, initialState);

  // action 실행을 해주는 즉, dispatch 해주는 함수를 미리 만들자.
  // Action 전용 함수 action : {type: 문자열, payload: 값}
  // Action는 State를 바꿔주는 역할을 하며, 리랜더링이 일어나게 함

  const actions = {
    add: todo => dispatch(addTodo(todo)),
    edit: (id, title) => dispatch(editTodo(id, title)),
    toggle: id => dispatch(toggleTodo(id)),
    remove: id => dispatch(deleteTodo(id)),
  };

  const value = {
    todos: state.todos,
    addTodo: actions.add,
    deleteTodo: actions.remove,
    toggleTodo: actions.toggle,
    editTodo: actions.edit,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}
