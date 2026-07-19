import { memo } from 'react';

export const ToDoSearch = memo(function ToDoSearch(props: React.HTMLProps<HTMLInputElement>): React.ReactNode {
  return (
    <input {...props } placeholder="Search..." />
  );
});
