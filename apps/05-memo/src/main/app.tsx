import { ToDoInput } from '@/components/todo-input';
import { ToDoList } from '@/components/todo-list';
import { ToDoSearch } from '@/components/todo-search';
import { useCallback, useMemo, useState } from 'react';

export type Todo = {
  id: number;
  text: string;
};

function generateTodos() {
  return Array.from({ length: 5000 }, (_, index) => ({
    id: index,
    text: `Todo ${index + 1}`,
  }));
}

export default function App(): React.ReactNode {
  const [todos, setTodos] = useState(generateTodos);
  const [input, setInput] = useState('');
  const [search, setSearch] = useState('');

  const addTodo = useCallback(() => {
    if (!input.trim()) return;

    setTodos((todos) => [...todos, { id: Date.now(), text: input }]);
    setInput('');
  }, [input]);

  const deleteTodo = useCallback((id: number) => {
    setTodos((todos) => todos.filter((todo) => todo.id !== id));
  }, []);

  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => todo.text.includes(search));
  }, [todos, search]);

  return (
    <div>
      <ToDoSearch value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Test" />
      <ToDoInput addToDo={addTodo} value={input} onChange={(e) => setInput(e.target.value) } />
      <ToDoList filteredTodos={filteredTodos} deleteTodo={deleteTodo} />
    </div>
  );
}
