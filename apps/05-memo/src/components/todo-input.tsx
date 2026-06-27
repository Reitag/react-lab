import { memo } from 'react';

interface InputProps {
  addToDo: () => void;
  setInput: React.Dispatch<React.SetStateAction<string>>;
  input: string;
}

export const ToDoInput = memo(function ToDoInput({
  addToDo,
  setInput,
  input,
}: InputProps): React.ReactNode {
  return (
    <>
      <input placeholder="New todo..." value={input} onChange={(e) => setInput(e.target.value)} />
      <button onClick={addToDo}>Add Todo</button>
    </>
  );
});
