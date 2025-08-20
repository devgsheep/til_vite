// action 실행을 해주는 즉, dispatch 해주는 함수를 미리 만들자.
// Action 전용 함수 action : {type: 문자열, payload: 값}

import { ACTIONS } from "./constants";

// Action는 State를 바꿔주는 역할을 하며, 리랜더링이 일어나게 함
export const addTodo = todo => ({ type: ACTIONS.ADD, payload: todo });
export const editTodo = (id, title) => ({
  type: ACTIONS.EDIT,
  payload: { id, title },
});
export const toggleTodo = id => ({ type: ACTIONS.TOGGLE, payload: { id } });
export const deleteTodo = id => ({ type: ACTIONS.DELETE, payload: { id } });
