import { useMemo, useState } from 'react';
import { CheckCircle2, ListTodo } from 'lucide-react';
import TodoInput from '@/components/TodoInput';
import TodoItem from '@/components/TodoItem';
import TodoFilters from '@/components/TodoFilters';
import { useTodos } from '@/hooks/useTodos';
import type { TodoFilter } from '@/types';

export default function HomePage() {
  const { todos, addTodo, toggleTodo, removeTodo, updateTodo, clearCompleted } = useTodos();
  const [filter, setFilter] = useState<TodoFilter>('all');

  const filteredTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed);
    if (filter === 'completed') return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 px-4 py-8 sm:py-12">
      <div className="mx-auto w-full max-w-2xl">
        <header className="mb-8 text-center">
          <div className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-white shadow-lg shadow-brand/30">
            <ListTodo size={28} />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            My Todos
          </h1>
          <p className="mt-2 text-slate-600">
            Stay organized — your tasks are saved locally in your browser.
          </p>
        </header>

        <div className="mb-4">
          <TodoInput onAdd={addTodo} />
        </div>

        {todos.length > 0 ? (
          <>
            <ul className="mb-4 flex flex-col gap-2">
              {filteredTodos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onRemove={removeTodo}
                  onUpdate={updateTodo}
                />
              ))}
              {filteredTodos.length === 0 && (
                <li className="rounded-lg border border-dashed border-slate-300 bg-white/50 px-4 py-6 text-center text-sm text-slate-500">
                  No {filter} tasks.
                </li>
              )}
            </ul>

            <TodoFilters
              filter={filter}
              onChange={setFilter}
              activeCount={activeCount}
              completedCount={completedCount}
              onClearCompleted={clearCompleted}
            />
          </>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white/60 px-6 py-12 text-center">
            <CheckCircle2 size={40} className="mx-auto mb-3 text-slate-400" />
            <p className="text-slate-600">All clear! Add your first task above.</p>
          </div>
        )}

        <footer className="mt-8 text-center text-xs text-slate-400">
          <p>Double-click a task to edit it.</p>
        </footer>
      </div>
    </div>
  );
}
