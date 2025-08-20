import { useEffect, useState } from "react";
import { useTodos } from "../contexts/todos/useTodos";

const TodoItem = ({ todo, editId, onStartEdit, onEndEdit }) => {
  // js 자리
  const { deleteTodo, toggleTodo, editTodo } = useTodos();
  // props로 전달받게되면, useEffect 사용이 불필요함
  const [editTitle, setEditTitle] = useState(todo.title);
  // 내가 수정중임을 체크함.
  // const [isEdit, setIsEdit] = useState(false);
  const isEdit = todo.id === editId; // true : 편집, false, null : 편집 중 아님

  // isEdit이 true이면 계속 업데이트
  // isEdit이 true이면 todo.title을 계속 업데이트
  useEffect(() => {
    if (isEdit) {
      setEditTitle(todo.title);
    }
  }, [isEdit, todo.title]);

  const handleToggle = () => {
    // console.log(todo.id, "번의 completed가 변경됨");
    toggleTodo(todo.id);
    onEndEdit();
  };
  const handleEdit = () => {
    // 편집으로 변경
    onStartEdit(todo.id);
  };

  const handleDelete = () => {
    // console.log(todo.id, "번이 삭제됨");
    deleteTodo(todo.id);
    onEndEdit();
  };

  const handleEditSave = () => {
    if (editTitle.trim()) {
      // 실제로 todos의 목록에 업데이트 진행
      //   console.log(todo.id, "번이 업데이트 됨", editTitle, "으로 변경 필요");
      editTodo(todo.id, editTitle);
      onEndEdit();
    }
  };

  const handleEditCancel = () => {
    // 취소했으므로 원본 데이터로 다시 복구
    setEditTitle(todo.title);
    onEndEdit();
  };

  const handleEditKeyDown = e => {
    if (e.key === "Enter") {
      handleEditSave();
    }
    if (e.key === "Escape") {
      handleEditCancel();
    }
  };

  const liStyle = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: todo.completed ? "gray" : "red",
  };

  const titleStyle = {
    textDecoration: todo.completed ? "line-through" : "none",
  };

  // jsx 자리
  return (
    <li style={liStyle}>
      {isEdit ? (
        <>
          <input
            type="text"
            value={editTitle}
            onChange={e => setEditTitle(e.target.value)}
            onKeyDown={handleEditKeyDown}
          />
          <button onClick={handleEditSave}>저장</button>
          <button onClick={handleEditCancel}>취소</button>
        </>
      ) : (
        <>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggle}
          />
          <span style={titleStyle}>{todo.title}</span>
          <button onClick={handleEdit}>수정</button>
          <button onClick={handleDelete}>삭제</button>
        </>
      )}
    </li>
  );
};

export default TodoItem;
