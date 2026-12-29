import { useMemo, useState } from "react";
import TodoFilters from "./components/TodoFilters";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { useTodos } from "./context/TodoContext";
import "./App.css";

const FILTERS = [
    { id: "all", label: "Все" },
    { id: "active", label: "Активные" },
    { id: "completed", label: "Выполненные" },
];

const EMPTY_MESSAGES = {
    all: "Задач пока нет — добавьте первую!",
    active: "Активных задач нет — всё выполнено 🎉",
    completed: "Выполненных задач пока нет",
};

function App() {
    const { todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted } =
        useTodos();
    const [filter, setFilter] = useState("all");

    const counts = useMemo(
        () => ({
            all: todos.length,
            active: todos.filter((todo) => !todo.completed).length,
            completed: todos.filter((todo) => todo.completed).length,
        }),
        [todos],
    );

    const filteredTodos = useMemo(
        () =>
            todos.filter((todo) => {
                if (filter === "active") return !todo.completed;
                if (filter === "completed") return todo.completed;
                return true;
            }),
        [todos, filter],
    );

    const emptyMessage =
        filter === "all" && todos.length === 0
            ? EMPTY_MESSAGES.all
            : EMPTY_MESSAGES[filter];

    return (
        <div className="app">
            <header className="app__header">
                <div className="app__brand">
                    <div className="app__logo" aria-hidden="true">
                        ✓
                    </div>
                    <div>
                        <h1 className="app__title">Мои задачи</h1>
                        <p className="app__subtitle">
                            Планируйте день — список сохранится в браузере
                        </p>
                    </div>
                </div>

                <div className="stats" aria-label="Статистика задач">
                    <div className="stat">
                        <span className="stat__value">{counts.active}</span>
                        <span className="stat__label">активных</span>
                    </div>
                    <div className="stat">
                        <span className="stat__value">{counts.completed}</span>
                        <span className="stat__label">выполнено</span>
                    </div>
                    <div className="stat">
                        <span className="stat__value">{counts.all}</span>
                        <span className="stat__label">всего</span>
                    </div>
                </div>
            </header>

            <main>
                <section className="panel" aria-label="Список задач">
                    <TodoForm onAdd={addTodo} />

                    <div className="panel__toolbar">
                        <TodoFilters
                            filter={filter}
                            onChange={setFilter}
                            counts={counts}
                            filters={FILTERS}
                        />
                        {counts.completed > 0 && (
                            <button
                                type="button"
                                className="panel__clear"
                                onClick={clearCompleted}
                            >
                                Очистить выполненные
                            </button>
                        )}
                    </div>

                    <TodoList
                        todos={filteredTodos}
                        onToggle={toggleTodo}
                        onDelete={deleteTodo}
                        onEdit={editTodo}
                        emptyMessage={emptyMessage}
                    />
                </section>

                <p className="app__hint">
                    Двойной клик по тексту задачи — редактирование.
                </p>
            </main>

            <footer className="app__footer">
                Данные хранятся в localStorage — обновите страницу, задачи
                останутся на месте.
            </footer>
        </div>
    );
}

export default App;
