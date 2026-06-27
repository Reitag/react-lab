import { memo } from 'react';

interface SearchProps {
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  search: string;
}

export const ToDoSearch = memo(function ToDoSearch({
  setSearch,
  search,
}: SearchProps): React.ReactNode {
  return (
    <input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
  );
});
