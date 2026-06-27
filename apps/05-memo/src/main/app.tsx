import { ToDoInput } from '@/components/todo-input';
import { ToDoList } from '@/components/todo-list';
import { ToDoSearch } from '@/components/todo-search';
import { useCallback, useMemo, useState } from 'react';

function generateTodos() {
  return Array.from({ length: 5000 }, (_, index) => ({
    id: index,
    text: `Todo ${index + 1}`,
  }));
}

export default function App(): React.ReactNode {
  const [todos, setTodos] = useState(() => generateTodos());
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
    return todos.filter((todo) => (search === '' ? true : todo.text.includes(search)));
  }, [todos, search]);

  return (
    <div>
      <ToDoSearch setSearch={setSearch} search={search} />
      <ToDoInput addToDo={addTodo} setInput={setInput} input={input} />
      <ToDoList filteredTodos={filteredTodos} deleteTodo={deleteTodo} />
    </div>
  );
}
