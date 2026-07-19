import { memo } from 'react';
import { type Todo } from '../main/app';

interface ItemProps {
  todo: Todo;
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
