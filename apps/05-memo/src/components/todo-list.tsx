import { memo } from 'react';
import { ToDoItem } from './todo-item';

interface ListProps {
  filteredTodos: {
    id: number;
    text: string;
  }[];
  deleteTodo: (id: number) => void;
}

export const ToDoList = memo(function ToDoList({
  filteredTodos,
  deleteTodo,
}: ListProps): React.ReactNode {
  return (
    <ul>
      {filteredTodos.map((todo) => (
        <ToDoItem key={todo.id} todo={todo} deleteTodo={deleteTodo} />
      ))}
    </ul>
  );
});
