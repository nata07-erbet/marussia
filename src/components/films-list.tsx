import { Film } from './film';
import styled from 'styled-components';
import { useNavigate } from 'react-router';
import { IMovie } from '../types/types';

const FilmsListEl = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 40px;
  width: 1280px;
`;

type FilmsListProps = {
  top10Films: IMovie[];
};

function FilmsList({ top10Films }: FilmsListProps) {
  const navigate = useNavigate();

  return (
    <FilmsListEl className='top-10__list list-reset'>
      {top10Films && top10Films
        .map((film) => (
        <Film
          key={film.id}
          film={film}
          count={top10Films.indexOf(film) + 1} 
          onClickCardFilm={() => {
            navigate(`/genres/${film.genres[0]&&film.genres[1]}/film/${film.id}`);
          }}       
        />
      ))}
    </FilmsListEl>
  );
}

export { FilmsList };
