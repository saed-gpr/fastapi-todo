import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import {
  Check,
  Circle,
  ClipboardList,
  ListFilter,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';

const API_URL = 'http://localhost:8000/todos';

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodoTitle, setNewTodoTitle] = useState('');
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setTodos(response.data);
    } catch (error) {
      console.error('Error fetching todos:', error);
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (e) => {
    e.preventDefault();

    const title = newTodoTitle.trim();

    if (!title || adding) return;

    try {
      setAdding(true);

      await axios.post(API_URL, {
        title,
        description: '',
      });

      setNewTodoTitle('');
      await fetchTodos();
    } catch (error) {
      console.error('Error adding todo:', error);
    } finally {
      setAdding(false);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTodos((current) => current.filter((todo) => todo.id !== id));
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  const toggleComplete = async (id, currentStatus) => {
    try {
      await axios.put(`${API_URL}/${id}`, {
        is_completed: !currentStatus,
      });

      setTodos((current) =>
        current.map((todo) =>
          todo.id === id
            ? { ...todo, is_completed: !currentStatus }
            : todo
        )
      );
    } catch (error) {
      console.error('Error toggling todo:', error);
    }
  };

  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((todo) => todo.is_completed).length;
    const remaining = total - completed;
    const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

    return {
      total,
      completed,
      remaining,
      progress,
    };
  }, [todos]);

  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      const matchesSearch = todo.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === 'all'
          ? true
          : filter === 'active'
            ? !todo.is_completed
            : todo.is_completed;

      return matchesSearch && matchesFilter;
    });
  }, [todos, filter, search]);

  const filterItems = [
    { id: 'all', label: 'همه', count: stats.total },
    { id: 'active', label: 'در حال انجام', count: stats.remaining },
    { id: 'completed', label: 'انجام شده', count: stats.completed },
  ];

  return (
    <main className="min-h-screen px-4 py-8 md:px-8">
      <div className="mx-auto w-full max-w-6xl" dir="rtl">
        {/* Header */}
        <header className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-300">
              <Sparkles size={14} />
              مدیریت کارها
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
              کارهای من
            </h1>

            <p className="mt-2 text-sm text-slate-400 md:text-base">
              کارهای روزانه‌ات را مرتب کن و با تمرکز بیشتری پیش برو.
            </p>
          </div>

          <div className="hidden items-center gap-2 text-sm text-slate-400 md:flex">
            <ClipboardList size={18} />
            <span>{stats.remaining} کار باقی مانده</span>
          </div>
        </header>

        {/* Stats */}
        <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            icon={<ClipboardList size={20} />}
            label="کل کارها"
            value={stats.total}
            description="تمام تسک‌ها"
          />

          <StatCard
            icon={<Circle size={20} />}
            label="در حال انجام"
            value={stats.remaining}
            description="کارهای باقی‌مانده"
          />

          <StatCard
            icon={<Check size={20} />}
            label="انجام شده"
            value={stats.completed}
            description="کارهای تکمیل شده"
          />
        </section>

        {/* Progress */}
        <section className="dashboard-card mb-6 p-5 md:p-6">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-300">
                میزان پیشرفت
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {stats.completed} از {stats.total} کار انجام شده
              </p>
            </div>

            <span className="text-lg font-bold text-white">
              {stats.progress}%
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-slate-800">
            <div
              className="progress-bar h-full rounded-full"
              style={{ width: `${stats.progress}%` }}
            />
          </div>
        </section>

        {/* Add Todo */}
        <section className="dashboard-card mb-6 overflow-hidden">
          <div className="border-b border-white/[0.06] px-5 py-4 md:px-6">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-indigo-500/10 p-2 text-indigo-400">
                <Plus size={18} />
              </div>

              <div>
                <h2 className="font-semibold text-white">
                  افزودن کار جدید
                </h2>
                <p className="text-xs text-slate-500">
                  یک کار جدید به لیستت اضافه کن
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={addTodo}
            className="flex flex-col gap-3 p-5 sm:flex-row md:p-6"
          >
            <div className="relative flex-1">
              <input
                type="text"
                value={newTodoTitle}
                onChange={(e) => setNewTodoTitle(e.target.value)}
                placeholder="مثلاً: مطالعه فصل اول کتاب..."
                className="dashboard-input w-full"
                dir="rtl"
              />

              {newTodoTitle && (
                <button
                  type="button"
                  onClick={() => setNewTodoTitle('')}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-white"
                  aria-label="پاک کردن"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            <button
              type="submit"
              disabled={adding || !newTodoTitle.trim()}
              className="primary-button sm:min-w-[130px]"
            >
              <Plus size={19} />
              {adding ? 'در حال افزودن...' : 'افزودن کار'}
            </button>
          </form>
        </section>

        {/* Todo Section */}
        <section className="dashboard-card overflow-hidden">
          {/* Toolbar */}
          <div className="border-b border-white/[0.06] p-5 md:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-2">
                <ListFilter size={18} className="text-slate-400" />

                <div className="flex flex-wrap gap-2">
                  {filterItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setFilter(item.id)}
                      className={`filter-button ${
                        filter === item.id ? 'filter-active' : ''
                      }`}
                    >
                      {item.label}
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                          filter === item.id
                            ? 'bg-white/10 text-white'
                            : 'bg-slate-800 text-slate-500'
                        }`}
                      >
                        {item.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative w-full lg:w-64">
                <Search
                  size={17}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="جستجوی کار..."
                  className="dashboard-input h-10 w-full pr-10"
                />
              </div>
            </div>
          </div>

          {/* Todos */}
          <div className="p-4 md:p-6">
            {loading ? (
              <LoadingState />
            ) : filteredTodos.length === 0 ? (
              <EmptyState
                hasTodos={todos.length > 0}
                filter={filter}
                search={search}
              />
            ) : (
              <div className="space-y-3">
                {filteredTodos.map((todo, index) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    index={index}
                    onToggle={toggleComplete}
                    onDelete={deleteTodo}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="py-6 text-center text-xs text-slate-600">
          ساخته شده برای مدیریت بهتر کارهای روزانه ✦
        </footer>
      </div>
    </main>
  );
}

function StatCard({ icon, label, value, description }) {
  return (
    <div className="stat-card group">
      <div className="flex items-start justify-between">
        <div className="rounded-xl border border-white/[0.06] bg-slate-900/70 p-3 text-indigo-400 transition duration-300 group-hover:scale-105 group-hover:bg-indigo-500/10">
          {icon}
        </div>

        <span className="text-3xl font-bold tracking-tight text-white">
          {value}
        </span>
      </div>

      <div className="mt-5">
        <p className="font-medium text-slate-200">{label}</p>
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      </div>
    </div>
  );
}

function TodoItem({ todo, index, onToggle, onDelete }) {
  return (
    <div
      className={`todo-item group ${
        todo.is_completed ? 'todo-completed' : ''
      }`}
      style={{ animationDelay: `${index * 45}ms` }}
    >
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <button
          onClick={() => onToggle(todo.id, todo.is_completed)}
          className={`todo-check ${
            todo.is_completed ? 'todo-check-completed' : ''
          }`}
          aria-label={todo.is_completed ? 'بازگرداندن کار' : 'تکمیل کار'}
        >
          {todo.is_completed && <Check size={15} strokeWidth={3} />}
        </button>

        <div className="min-w-0">
          <p
            className={`truncate text-sm font-medium transition-all duration-300 md:text-[15px] ${
              todo.is_completed
                ? 'text-slate-500 line-through'
                : 'text-slate-200'
            }`}
          >
            {todo.title}
          </p>

          <p className="mt-1 text-[11px] text-slate-600">
            {todo.is_completed ? 'تکمیل شده' : 'در حال انجام'}
          </p>
        </div>
      </div>

      <button
        onClick={() => onDelete(todo.id)}
        className="delete-button"
        aria-label="حذف کار"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="space-y-3">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="h-[72px] animate-pulse rounded-2xl border border-white/[0.05] bg-slate-900/60"
        />
      ))}
    </div>
  );
}

function EmptyState({ hasTodos, filter, search }) {
  let title = 'هنوز کاری اضافه نکردی';
  let description = 'اولین کار خودت را اضافه کن و شروع کنیم.';

  if (search) {
    title = 'نتیجه‌ای پیدا نشد';
    description = 'عبارت جستجو را تغییر بده و دوباره امتحان کن.';
  } else if (hasTodos && filter === 'active') {
    title = 'همه کارها انجام شدند!';
    description = 'آفرین! در حال حاضر کاری باقی نمانده است.';
  } else if (hasTodos && filter === 'completed') {
    title = 'هنوز کاری تکمیل نشده';
    description = 'با انجام اولین کار، اینجا نمایش داده می‌شود.';
  }

  return (
    <div className="empty-state">
      <div className="empty-icon">
        <ClipboardList size={28} />
      </div>

      <h3 className="mt-5 text-base font-semibold text-slate-200">
        {title}
      </h3>

      <p className="mt-2 text-sm text-slate-500">{description}</p>
    </div>
  );
}

export default App;