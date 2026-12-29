import { createContext, useContext, useEffect, useState } from "react";

export const TODOS_STORAGE_KEY = "todos";
export const TodoContext = createContext(null);

function loadTodos() {
    try {
        const raw = localStorage.getItem(TODOS_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveTodos(todos) {
    try {
        localStorage.setItem(TODOS_STORAGE_KEY, JSON.stringify(todos));
    } catch {
        // localStorage может быть недоступен (например, приватный режим)
    }
}

export function TodoProvider({ children }) {
    // Ленивая инициализация: чтение localStorage только при монтировании
    const [todos, setTodos] = useState(loadTodos);

    // Синхронизация с localStorage при каждом изменении списка
    useEffect(() => {
        saveTodos(todos);
    }, [todos]);

    const addTodo = (text) => {
        const trimmed = text.trim();
        if (!trimmed) return;

        const newTodo = {
            id: Date.now(),
            text: trimmed,
            completed: false,
        };

        setTodos((prev) => [...prev, newTodo]);
    };

    const toggleTodo = (id) => {
        setTodos((prev) =>
            prev.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo,
            ),
        );
    };

    const deleteTodo = (id) => {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
    };

    const editTodo = (id, text) => {
        const trimmed = text.trim();
        if (!trimmed) return;

        setTodos((prev) =>
            prev.map((todo) =>
                todo.id === id ? { ...todo, text: trimmed } : todo,
            ),
        );
    };

    const clearCompleted = () => {
        setTodos((prev) => prev.filter((todo) => !todo.completed));
    };

    const value = {
        todos,
        addTodo,
        toggleTodo,
        deleteTodo,
        editTodo,
        clearCompleted,
    };

    return (
        <TodoContext.Provider value={value}>{children}</TodoContext.Provider>
    );
}

export function useTodos() {
    const context = useContext(TodoContext);

    if (!context) {
        throw new Error("useTodos должен использоваться внутри TodoProvider");
    }

    return context;
}
