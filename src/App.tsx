// 必要な React の機能をインポート
import { useState, useEffect } from 'react';
import { useMemo } from 'react';
// Todo型のインポート
import type { Todo } from './types/todolist';
// Todoアイテム表示用のコンポーネントをインポート
import TodoItem from './component/todolist-Item';
// スタイルのインポート
import './App.css';

function App() {
  // Todo一覧の状態
  const [todos, setTodos] = useState<Todo[]>([]);
  // タイトル入力欄の状態
  const [title, setTitle] = useState('');
  // 説明入力欄の状態
  const [description, setDescription] = useState('');
  // カテゴリ選択の状態
  const [category, setCategory] = useState('カテゴリ選択');
  // 締切日入力欄の状態
  const [deadline, setDeadline] = useState('');
  // タスク表示の完了フィルター（すべて／未完了／完了）
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  // カテゴリ別フィルター
  const [categoryFilter, setCategoryFilter] = useState<string>('すべて');

  // アプリ起動時にローカルストレージからデータ読み込み
  useEffect(() => {
    const storedTodos = localStorage.getItem('todos');
    if (storedTodos) {
      setTodos(JSON.parse(storedTodos));
    }
  }, []);

  // todosに変更があったときローカルストレージに保存
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // タスク追加時の処理
  const handleAdd = () => {
    if (title.trim() === '') {
      alert('タスクのタイトルを入力してください。');
      return;
    }

    if (description.trim() === '') {
      alert('説明を入力してください。');
      return;
    }

    if (category === 'カテゴリ選択') {
      alert('カテゴリを選択してください。');
      return;
    }

    if (deadline.trim() === '') {
      alert('締切日を入力してください。');
      return;
    }

    // 新しいタスクオブジェクトを作成
    const newTodo: Todo = {
      id: Date.now(),
      title,
      description,
      category,
      deadline,
      completed: false,
    };

    // 新しいタスクを既存のタスクリストに追加
    setTodos([...todos, newTodo]);
    // 入力欄をリセット
    setTitle('');
    setDescription('');
    setCategory('カテゴリ選択');
    setDeadline('');
  };

  // 完了/未完了切り替え
  const handleToggle = (id: number) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );

    if (categoryFilter !== 'すべて') {
      setCategoryFilter('すべて');
    }
  };

  // タスクの削除処理
  const handleDelete = (id: number) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  // フィルターされたタスクリストの取得
  const filteredTodos = useMemo(() => {
    return todos.filter(todo => {
      if (filter === 'active' && todo.completed) return false;
      if (filter === 'completed' && !todo.completed) return false;
      if (categoryFilter !== 'すべて' && todo.category !== categoryFilter) return false;
      return true;
    });
  }, [todos, filter, categoryFilter]);
  

  return (
    <div className="app-container">
      <h1>TODO LIST <span className='subtitle'>- やるべきこと -</span></h1>

      {/* タスク追加フォーム */}
      <div className="form">
        <h2>- タスク追加</h2>
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="タスクを入力"
        />
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="説明を追加"
        />
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          style={{
            width: '200px',
            height: '40px',
            fontSize: '14px',
            fontFamily: 'Zen Maru Gothic, sans-serif',
            fontWeight: 500,
            color: category === 'カテゴリ選択' ? '#C3C3C3' : '#222',
            padding: '10px 28px 10px 15px',
            appearance: 'none',
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg width=\'10\' height=\'6\' viewBox=\'0 0 10 6\' fill=\'none\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M1 1L5 5L9 1\' stroke=\'%23ECCAAE\' stroke-width=\'1.5\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/%3E%3C/svg%3E")',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right 8px center',
            backgroundSize: '12px 6px',
            border: '1.5px solid #ECCAAE',
            borderRadius: '3px',
          }}
        >
          <option selected disabled>カテゴリ選択</option>
          <option value="仕事">仕事</option>
          <option value="学校">学校</option>
          <option value="勉強">勉強</option>
          <option value="その他">その他</option>
        </select>
        <input
          type="text"
          placeholder="締切日"
          onFocus={(e) => (e.target.type = 'date')}
          onBlur={(e) => { if (!e.target.value) e.target.type = 'text' }}
          value={deadline}
          onChange={e => setDeadline(e.target.value)}
          className="border p-1 rounded"
          style={{
            width: '167px',
            color: '#555',
          }}
        />

        <button onClick={handleAdd}>追加</button>
      </div>

      {/* タスクリスト表示エリア */}
      <div className="task_list">
        <h2 className='task_list_title'>- タスク一覧</h2>

        {/* フィルターボタン（未完了・完了） */}
        <div className="filter-buttons">
          <button onClick={() => setFilter('active')} className={filter === 'active' ? 'active' : ''}>未完了</button>
          <button onClick={() => setFilter('completed')} className={filter === 'completed' ? 'active' : ''}>完了済み</button>
        </div>

        {/* カテゴリ別フィルター */}
        <h3>- カテゴリ別</h3>
        <div className="category-buttons">
          <button
            className={categoryFilter === 'すべて' ? 'active' : ''}
            onClick={() => setCategoryFilter('すべて')}
          >
            すべて
          </button>
          <button
            className={`category-button-work ${categoryFilter === '仕事' ? 'active' : ''}`}
            onClick={() => setCategoryFilter('仕事')}
          >
            仕事
          </button>
          <button
            className={`category-button-school ${categoryFilter === '学校' ? 'active' : ''}`}
            onClick={() => setCategoryFilter('学校')}
          >
            学校
          </button>
          <button
            className={`category-button-study ${categoryFilter === '勉強' ? 'active' : ''}`}
            onClick={() => setCategoryFilter('勉強')}
          >
            勉強
          </button>
          <button
            className={`category-button-other ${categoryFilter === 'その他' ? 'active' : ''}`}
            onClick={() => setCategoryFilter('その他')}
          >
            その他
          </button>
        </div>

        {/* フィルターされたタスクの表示 */}
        <div className="todo-list">
          {filteredTodos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;