import { memo } from 'react';

interface InputProps extends React.HTMLProps<HTMLInputElement> {
  addToDo: () => void;
}

export const ToDoInput = memo(function ToDoInput({
  addToDo,
  ...inputProps
}: InputProps): React.ReactNode {
  return (
    <>
      <input {...inputProps} placeholder="New todo..." />
      <button onClick={addToDo}>Add Todo</button>
    </>
  );
});
