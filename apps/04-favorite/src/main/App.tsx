import FavoritesList from '@/components/FavoritesList';
import ItemsList from '@/components/ItemsList';
import { useState } from 'react';

export default function App(): React.ReactNode {
  const [visible, setVisible] = useState(false);

  const handleVisibilityFavoritesList = () => {
    setVisible(!visible);
  };

  return (
    <>
      <div>
        <ItemsList />
      </div>
      <button onClick={() => handleVisibilityFavoritesList()}>Favorites</button>
      <div>{visible && <FavoritesList />}</div>
    </>
  );
}
