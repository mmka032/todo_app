// Todoオブジェクトの型定義
export type Todo = {
  id: number; 
  title: string; // タイトル
  description: string; // 説明
  category: string; // カテゴリ（
  deadline: string; // 締切日（フォーマットは文字列）
  completed: boolean; // 完了状態（true: 完了済み, false: 未完了）
};
