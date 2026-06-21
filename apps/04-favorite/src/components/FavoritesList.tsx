import { RootState } from '@/store/store';
import { useDispatch, useSelector } from 'react-redux';
import { clear } from '@/store/slices/counter-slice';

export default function FavoritesList(): React.ReactNode {
  const items = useSelector((state: RootState) => state.favorites.items);
  const dispatch = useDispatch();

  return (
    <div style={{ maxWidth: '500px', padding: '20px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '15px',
        }}
      >
        <h4>Favorites</h4>
        {items.length > 0 && <button onClick={() => dispatch(clear())}>Clear</button>}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {items.map((item) => (
          <div key={item.id}>
            <span>{item.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
