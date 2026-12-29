import { useEffect, useRef, useState } from "react";

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState(todo.text);
    const inputRef = useRef(null);
    const cancelledRef = useRef(false);

    useEffect(() => {
        if (editing) {
            inputRef.current?.focus();
            inputRef.current?.select();
        }
    }, [editing]);

    const startEdit = () => {
        setDraft(todo.text);
        cancelledRef.current = false;
        setEditing(true);
    };

    const save = () => {
        if (cancelledRef.current) {
            cancelledRef.current = false;
            setEditing(false);
            setDraft(todo.text);
            return;
        }

        const value = draft.trim();
        if (!value) {
            setEditing(false);
            setDraft(todo.text);
            return;
        }

        onEdit(todo.id, value);
        setEditing(false);
    };

    const cancel = () => {
        cancelledRef.current = true;
        setEditing(false);
        setDraft(todo.text);
    };

    const handleKeyDown = (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            save();
        } else if (event.key === "Escape") {
            event.preventDefault();
            cancel();
        }
    };

    return (
        <li
            className={`todo-item${todo.completed ? " todo-item--done" : ""}`}
        >
            <label className="todo-item__check">
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => onToggle(todo.id)}
                    aria-label={`Отметить задачу «${todo.text}»`}
                />
                <span className="todo-item__box" aria-hidden="true">
                    ✓
                </span>
            </label>

            {editing ? (
                <input
                    ref={inputRef}
                    type="text"
                    className="todo-item__edit"
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    onBlur={save}
                    onKeyDown={handleKeyDown}
                    aria-label="Редактировать задачу"
                />
            ) : (
                <span
                    className="todo-item__text"
                    onDoubleClick={startEdit}
                    title="Двойной клик — редактировать"
                >
                    {todo.text}
                </span>
            )}

            <button
                type="button"
                className="todo-item__delete"
                onClick={() => onDelete(todo.id)}
                aria-label={`Удалить задачу «${todo.text}»`}
                title="Удалить"
            >
                ✕
            </button>
        </li>
    );
}

export default TodoItem;
