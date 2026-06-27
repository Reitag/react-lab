import { memo } from 'react';

interface ItemProps {
  todo: {
    id: number;
    text: string;
  };
  deleteTodo: (id: number) => void;
}

export const ToDoItem = memo(function ToDoItem({ todo, deleteTodo }: ItemProps): React.ReactNode {
  return (
    <li>
      {todo.text}
      <button onClick={() => deleteTodo(todo.id)}>Delete</button>
    </li>
  );
});
