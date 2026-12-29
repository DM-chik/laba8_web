function TodoFilters({ filter, onChange, counts, filters }) {
    return (
        <div className="todo-filters" role="group" aria-label="Фильтр задач">
            {filters.map((item) => (
                <button
                    key={item.id}
                    type="button"
                    className={
                        filter === item.id
                            ? "todo-filters__btn todo-filters__btn--active"
                            : "todo-filters__btn"
                    }
                    onClick={() => onChange(item.id)}
                    aria-pressed={filter === item.id}
                >
                    {item.label}
                    <span className="todo-filters__count">{counts[item.id]}</span>
                </button>
            ))}
        </div>
    );
}

export default TodoFilters;
