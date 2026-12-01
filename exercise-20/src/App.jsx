import { useState } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'hey whtsapp', completed: false },
    { id: 2, text: 'how are yu doing', completed: true },
    { id: 3, text: 'This is cool right ?', completed: false },
  ]);
  const [input, setInput] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
    setInput('');
  }

  function toggleTodo(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }

  function deleteTodo(id) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  return (
    <div className="mx-auto max-w-md rounded-xl bg-white p-8 shadow-md">
      <h1 className="mb-8 text-center text-3xl font-bold text-gray-800">My Todo List</h1>

      <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new todo..."
          className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-brand"
        />
        <button
          type="submit"
          className="rounded-lg bg-brand px-6 py-2 font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          Add
        </button>
      </form>

      <ul className="space-y-3">
        {todos.map((todo) => (
          // `group`: carruurta waxay isticmaali karaan group-hover
          <li
            key={todo.id}
            className="group flex items-center gap-3 rounded-lg bg-gray-50 p-3 transition-colors hover:bg-gray-100"
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
              className="h-5 w-5 cursor-pointer accent-blue-600"
            />
            <span
              className={`flex-1 ${todo.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}
            >
              {todo.text}
            </span>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="px-2 py-1 text-red-600 opacity-0 transition-opacity hover:text-red-700 focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {todos.length === 0 && (
        <p className="mt-6 text-center text-gray-500">No todos yet. Add some tasks above!</p>
      )}
    </div>
  );
}

function StudyTimer() {
  return (
    <div className="mx-auto max-w-md rounded-xl bg-white p-8 text-center shadow-md">
      <h1 className="text-3xl font-bold text-gray-800">Study Timer</h1>
      <p className="mt-4 text-gray-500">Coming soon.</p>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('todo');

  const tabs = [
    { id: 'todo', label: 'Todo App' },
    { id: 'timer', label: 'Study Timer' },
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="flex justify-center gap-4 bg-white py-4 shadow-sm">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-lg px-4 py-2 transition-colors ${
              activeTab === tab.id
                ? 'bg-purple-100 text-brand-dark'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Content */}
      <main className="min-h-[calc(100vh-72px)] bg-gradient-to-br from-purple-100 to-blue-100 px-4 py-8">
        {activeTab === 'todo' ? <TodoApp /> : <StudyTimer />}
      </main>
    </div>
  );
}