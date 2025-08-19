import { useEffect, useState } from "react";

const TodoItem = ({
  todo,
  isEdit, // true 혹은 false의 값을 가지고 있음
  onEdit,
  onCancel,
  onSaveEdit,
  onDelete,
  onToggle,
}) => {
  // js 자리
  // props로 전달받게되면, useEffect 사용이 불필요함
  const [editTitle, setEditTitle] = useState(todo.title);

  // isEdit이 true이면 계속 업데이트
  // isEdit이 true이면 todo.title을 계속 업데이트
  useEffect(() => {
    if (isEdit) {
      setEditTitle(todo.title);
    }
  }, [isEdit, todo.title]);

  const handleToggle = () => {
    // console.log(todo.id, "번의 completed가 변경됨");
    onToggle(todo.id);
  };
  const handleEdit = () => {
    onEdit(todo.id);
  };

  const handleDelete = () => {
    // console.log(todo.id, "번이 삭제됨");
    onDelete(todo.id);
  };

  const handleEditSave = () => {
    if (editTitle.trim()) {
      // 실제로 todos의 목록에 업데이트 진행
      //   console.log(todo.id, "번이 업데이트 됨", editTitle, "으로 변경 필요");
      onSaveEdit(todo.id, editTitle);
    }
  };

  const handleEditCancel = () => {
    // 취소했으므로 원본 데이터로 다시 복구
    setEditTitle(todo.title);
    onCancel();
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
