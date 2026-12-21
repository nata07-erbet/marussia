import { useGetFavoritesQuery } from '../services/favorites-api';
import { GenreFilmsList } from './genre-films-list';
import { Loader } from '../components/loader';

function FavoriteFilms() {
  const { data: favoritesFilms, isLoading } = useGetFavoritesQuery();
  if (!favoritesFilms || isLoading) {
     return <Loader />;
  }

  return <GenreFilmsList films={favoritesFilms} />;
}

export { FavoriteFilms };
