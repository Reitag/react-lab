import FavoritesList from '@/components/FavoritesList';
import ItemsList from '@/components/ItemsList';
import { useState } from 'react';

export default function App(): React.ReactNode {
  const [visible, setVisible] = useState(false);

  const toggleFavoritesList = () => {
    setVisible(visible => !visible); // ожидание: true
    // console.log(visible); // false
  };

  return (
    <>
      <ItemsList />
      <button onClick={toggleFavoritesList}>Favorites</button>
      {visible && <FavoritesList />}
    </>
  );
}
