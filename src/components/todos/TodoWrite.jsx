import { useState } from "react";
import { useTodos } from "../contexts/todos/useTodos";
import { useNavigate } from "react-router-dom";

const TodoWrite = () => {
  // js 자리
  const navigate = useNavigate();
  const { addTodo } = useTodos();
  const [title, setTitle] = useState("");

  const handleKeyDown = e => {
    if (e.key === "Enter") {
      handleSave();
    }
  };

  const handleSave = () => {
    if (title.trim()) {
      console.log("새로운 할일 추가", title);
      const newTodo = {
        id: Date.now().toString(),
        title: title,
        completed: false,
      };
      addTodo(newTodo);
      // 저장후 리셋
      setTitle("");
      // 목록 페이지로 이동하자.
      navigate("/todos");
    }
  };
  // jsx 자리
  return (
    <div className="flex flex-col gap-2 sm:flex-row items-center">
      <div className="relative flex-1">
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full rounded-xl border border-neutral-300 bg-white py-2 px-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-neutral-700 dark:bg-neutral-900 dark:focus:border-brand-400 dark:focus:ring-brand-900/40"
          aria-label="할일 제목 입력"
        />
      </div>
      <button
        onClick={handleSave}
        className="rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow hover:bg-brand-700 active:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 dark:hover:bg-brand-500"
      >
        등록
      </button>
    </div>
  );
};

export default TodoWrite;
