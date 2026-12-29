import { useState } from "react";

function TodoForm({ onAdd }) {
    const [text, setText] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!text.trim()) return;

        onAdd(text.trim());
        setText("");
    };

    return (
        <form className="todo-form" onSubmit={handleSubmit}>
            <input
                type="text"
                className="todo-form__input"
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="Что нужно сделать?"
                aria-label="Текст новой задачи"
                autoComplete="off"
            />
            <button type="submit" className="todo-form__submit">
                <span aria-hidden="true">＋</span>
                Добавить
            </button>
        </form>
    );
}

export default TodoForm;
