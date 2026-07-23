import { useState, useEffect } from 'react';
import axios from 'axios';
import { Check, Trash2, Plus } from 'lucide-react';

const API_URL = 'http://localhost:8000/todos'; // آدرس بک‌اند شما

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodoTitle, setNewTodoTitle] = useState('');

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await axios.get(API_URL);
      setTodos(response.data);
    } catch (error) {
      console.error('Error fetching todos:', error);
    }
  };

  const addTodo = async (e) => {
    e.preventDefault();
    if (!newTodoTitle.trim()) return;
    try {
      await axios.post(API_URL, { title: newTodoTitle, description: '' });
      setNewTodoTitle('');
      fetchTodos();
    } catch (error) {
      console.error('Error adding todo:', error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchTodos();
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  const toggleComplete = async (id, currentStatus) => {
    try {
      await axios.put(`${API_URL}/${id}`, { is_completed: !currentStatus });
      fetchTodos();
    } catch (error) {
      console.error('Error toggling todo:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex justify-center items-center p-4">
      {/* Container اصلی کارت */}
      <div className="w-full max-w-md bg-gray-800 p-6 rounded-xl shadow-xl border border-gray-700">
        
        {/* هدر */}
        <div className="mb-6 border-b border-gray-700 pb-4">
          <h1 className="text-2xl font-semibold text-center text-white" dir="rtl">
            تسک‌های من
          </h1>
        </div>

        {/* بخش ورودی */}
        <form onSubmit={addTodo} className="flex gap-3 mb-8">
          <input
            type="text"
            value={newTodoTitle}
            onChange={(e) => setNewTodoTitle(e.target.value)}
            placeholder="یک کار جدید بنویس..."
            className="flex-grow bg-gray-700 text-white rounded-lg p-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 border border-gray-600"
            dir="rtl"
          />
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-lg transition-colors flex items-center justify-center"
          >
            <Plus size={22} />
          </button>
        </form>

        {/* لیست تسک‌ها */}
        <div className="space-y-3">
          {todos.length === 0 ? (
            <p className="text-center text-gray-500 py-4" dir="rtl">
              هیچ تسکی وجود ندارد.
            </p>
          ) : (
            todos.map((todo) => (
              <div
                key={todo.id}
                className="flex items-center justify-between p-4 bg-gray-750 hover:bg-gray-700 rounded-lg transition-all duration-150 border border-gray-700"
                dir="rtl"
              >
                <div className="flex items-center gap-3">
                  {/* دکمه تیک */}
                  <button
                    onClick={() => toggleComplete(todo.id, todo.is_completed)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition ${
                      todo.is_completed
                        ? 'bg-emerald-500 border-emerald-500'
                        : 'border-gray-500 hover:border-indigo-500'
                    }`}
                  >
                    {todo.is_completed && <Check size={14} className="text-white" />}
                  </button>
                  
                  {/* متن تسک */}
                  <span
                    className={`text-lg transition ${
                      todo.is_completed ? 'text-gray-500 line-through' : 'text-white'
                    }`}
                  >
                    {todo.title}
                  </span >
                </div>

                {/* دکمه حذف */}
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="text-gray-500 hover:text-red-500 p-1"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;