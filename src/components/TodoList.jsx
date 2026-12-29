import TodoItem from "./TodoItem";

function TodoList({ todos, onToggle, onDelete, onEdit, emptyMessage }) {
    if (todos.length === 0) {
        return (
            <div className="todo-empty">
                <span className="todo-empty__icon" aria-hidden="true">
                    🗒️
                </span>
                <p>{emptyMessage}</p>
            </div>
        );
    }

    return (
        <ul className="todo-list">
            {todos.map((todo) => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onEdit={onEdit}
                />
            ))}
        </ul>
    );
}

export default TodoList;
