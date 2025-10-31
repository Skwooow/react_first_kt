import React, { useState } from 'react';
import './App.css';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  const addTodo = () => {
    if (inputValue.trim() === '') return;
    setTodos([
      ...todos,
      { id: Date.now(), text: inputValue.trim(), completed: false }
    ]);
    setInputValue('');
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const startEditing = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = () => {
    if (editText.trim() === '') return;
    setTodos(todos.map(todo =>
      todo.id === editingId ? { ...todo, text: editText.trim() } : todo
    ));
    setEditingId(null);
    setEditText('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleKeyDown = (e, action) => {
    if (e.key === 'Enter') {
      action();
    }
  };

  return (
    <div className="app-container">
      <h1 className="app-title">Чек-лист</h1>

      <div className="input-section">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => handleKeyDown(e, addTodo)}
          placeholder="Введите новое дело"
        />
        <button class="ented-butt" onClick={addTodo}>Добавить</button>
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item">
            {editingId === todo.id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, saveEdit)}
                  autoFocus
                  className="edit-input"
                />
                <div className="edit-buttons">
                  <button class="yes-butt" onClick={saveEdit}>✅</button>
                  <button class="no-butt" onClick={cancelEdit}>❌</button>
                </div>
              </>
            ) : (
              <>
                <input class="checkbox"
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span
                  className={`todo-text ${todo.completed ? 'completed' : ''}`}
                  onDoubleClick={() => startEditing(todo)}
                >
                  {todo.text}
                </span>
                <div className="todo-buttons">
                  <button class="action-buuts" onClick={() => startEditing(todo)}>✏️</button>
                  <button class="action-buuts"onClick={() => deleteTodo(todo.id)}>🗑️</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>

      {todos.length === 0 && <p className="empty-list">Список дел пуст</p>}
    </div>
  );
}