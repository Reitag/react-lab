import { RootState } from '@/store/store';
import { useDispatch, useSelector } from 'react-redux';
import { add, remove } from '@/features/counter-slice';

const items = [
  { id: '1', title: 'React Basics' },
  { id: '2', title: 'Redux Toolkit Guide' },
  { id: '3', title: 'State Management Patterns' },
];

export default function ItemsList(): React.ReactNode {
  const favoriteItems = useSelector((state: RootState) => state.favorites.items);
  const dispatch = useDispatch();

  const checkItemInFavoritesList = (id: string): boolean => {
    return favoriteItems.some((item) => item.id === id);
  };

  return (
    <div style={{ maxWidth: '500px', padding: '20px' }}>
      <h4>Items</h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px',
              borderBottom: '1px solid #eee',
            }}
          >
            <span>{item.title}</span>

            <div style={{ marginLeft: '20px' }}>
              {checkItemInFavoritesList(item.id) ? (
                <button onClick={() => dispatch(remove(item.id))}>Remove</button>
              ) : (
                <button onClick={() => dispatch(add(item))}>Add</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
