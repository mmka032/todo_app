// Todo型をインポート
import type { Todo } from '../types/todolist';

// コンポーネントのprops型を定義
type Props = {
  todo: Todo; // 表示するTodoオブジェクト
  onToggle: (id: number) => void; // 完了状態の切り替え関数
  onDelete: (id: number) => void; // 削除関数
}

// タスクカードを表示するコンポーネント
const TodoItem = ({ todo, onToggle, onDelete }: Props) => {
  return (
    <div className={`todo-card ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-header">
        {/* タイトル。クリックで完了状態を切り替え */}
        <h4
          onClick={() => onToggle(todo.id)}
          style={{
            textDecoration: todo.completed ? 'line-through' : 'none',
            cursor: 'pointer',
            userSelect: 'none',
          }}
        >
          {todo.title}
        </h4>
      </div>

      {/* 説明文の表示 */}
      <p className="todo-description">
        説明：
        <br />
        {todo.description}
      </p>

      {/* フッター：カテゴリ・締切日・削除ボタン */}
      <div className="todo-footer">
        <span className={`category-tag category-${todo.category}`}>
          カテゴリ：{todo.category}
        </span>
        <span className="deadline">締切日: {todo.deadline}</span>
        <button onClick={() => onDelete(todo.id)} className="delete-button">
          削除
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
