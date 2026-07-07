import { useState } from 'react';
import { useGetTodosQuery, useAddTodoMutation, useUpdateTodoMutation, useDeleteTodoMutation } from '../services/todoApi';

const Todo = () => {
  const { data: todos = [], isLoading } = useGetTodosQuery();
  const [addTodo] = useAddTodoMutation();
  const [updateTodo] = useUpdateTodoMutation();
  const [deleteTodo] = useDeleteTodoMutation();

  const [newTodo, setNewTodo] = useState('');

  const handleAddTodo = async () => {
    if (newTodo.trim() === '') return;newTodo
    await addTodo({ text: newTodo, completed: false });
    setNewTodo('');
  };

  const handleToggleComplete = async (todo) => {
    await updateTodo({
      ...todo,
      completed: !todo.completed,
    });
  };

  const handleDelete = async (id) => {
    await deleteTodo(id);
  };

  if (isLoading) return <div className="text-center text-xl">Loading...</div>;

  return (
    <div className="max-w-lg mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h1 className="text-3xl font-semibold text-center mb-6">To-Do List</h1>

      {/* Add Todo */}
      <div className="flex mb-6">
        <input
          type="text"
          className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Add a new todo"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />
        <button
          onClick={handleAddTodo}
          className="bg-blue-500 text-white px-6 py-2 ml-2 rounded-lg shadow-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Add
        </button>
      </div>

      {/* To-Do List */}
      {todos.length === 0 ? (
        <div className="text-center text-gray-500">No tasks to display!</div>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id} className="flex justify-between items-center mb-4 p-4 bg-gray-50 rounded-lg shadow hover:bg-gray-100 transition-all duration-200">
              <div
                onClick={() => handleToggleComplete(todo)}
                className={`cursor-pointer ${todo.completed ? 'line-through text-gray-500' : 'text-gray-800'}`} 
              >
              {todo.text}
              </div>
              <button
                onClick={() => handleDelete(todo.id)}
                className="bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Todo;
