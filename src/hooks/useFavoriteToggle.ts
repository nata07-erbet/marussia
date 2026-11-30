import { useState } from 'react';
import { IMovie } from '../types/types';
import { usePostFavoritesMutation } from '../services/favorites-api';
import { useOutletContext } from 'react-router';

interface IUseFavoriteToggle {
  onClickAuth: () => void,
}

function useFavoriteToggle({
  onClickAuth,
}: IUseFavoriteToggle) 
{
  const [isFavorite, setIsFavorite] = useState(false);
  // const { isAuthenticated } = useOutletContext<{isAuthenticated: boolean}>();
  const isAuthenticated = true;
 
  const [
    postFavorites, _
  ] = usePostFavoritesMutation();

  const handleToggleFavorites = (filmId: (IMovie['id'])) => {
    if(!filmId) return;

    if (isAuthenticated) {
      if (!isFavorite) {
        setIsFavorite(true);
        postFavorites(filmId.toString());

      } else { 
        setIsFavorite(false);
      }
    } else {
      onClickAuth();
    }
  };

  return {
    isFavorite,
    handleToggleFavorites
  };
}

export { useFavoriteToggle };
