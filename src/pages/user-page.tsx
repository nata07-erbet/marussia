import  { useEffect, useState } from 'react';
import styled from 'styled-components';
import classNames from 'classnames';
import { useNavigate } from 'react-router';
import { useGetProfileQuery, usePostLogoutMutation} from '../services/auth-api';
import { useGetFavoritesQuery } from '../services/favorites-api';
import { GenreFilmsList } from '../components/genre-films-list';
import { SamplePageProps } from './sample-page';
import { Account } from '../components/account';
import { AppRoutes } from '../const/const';
import { ITab } from '../types/types';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { setIsAuthenticated } from '../store/slices/auth-slice';

const TitleOfGenre = styled.h2`
  position: relative;
  font-weight: 700;
  font-size: 48px;
  line-height: 117%;
  color: #fff;
`;

const WrapperTabs = styled.div`
  display: flex;
  gap: 64px;
`;

const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const WrapperButton = styled.div`
  display: flex;
  justify-content: space-around;
  margin-top: 64px;
`;

const IconFavorite = styled.svg`{
  position: absolute
}`;

const IconUser = styled.svg`{
  position: absolute
}`;

const Tab = styled.button`
  font-weight: 400;
  font-size: 24px;
  line-height: 133%;
  color: #fff;
  background-color: transparent;
  border: none;
`;

const Button = styled.button`
  border-radius: 28px;
  border: 0;
  width: 218px;
  height: 56px;
  background: #67a5eb;
`;

const TextButton = styled.span`
  font-weight: 700;
  font-size: 18px;
  line-height: 133%;
  color: #fff;
`;

function UserPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [activeTab, setActiveTab] = useState<ITab>('favorites');
 
  const { data: favoritesFilms, isSuccess: isLoadFavoritesFilms } =
    useGetFavoritesQuery();

  const { data: userData } = useGetProfileQuery();
  const [postLogout, { isSuccess }] = usePostLogoutMutation();

  const tabFavoriteClass = classNames({
    'tab-favorite': true,
    active: activeTab
  });

  const handleClickTab = () => {
    setActiveTab((prev) => prev === 'favorites' ? 'account' : 'favorites')
  };

  const handleExitUser = () => {
    postLogout();
  };

  useEffect(() => {
    if(isSuccess) {
      navigate(AppRoutes.Main);
      dispatch(setIsAuthenticated(false));
    }
  });

  return (
    <>
      <section className='genre-films'>
        <TitleOfGenre className='genre-films__title'>Мой аккаунт</TitleOfGenre>
        <WrapperTabs>
          <IconWrapper
            className={classNames('tab-favorite', {
              active: activeTab === 'favorites'
            })}
          >
           

            <Tab onClick={handleClickTab}>Избранные фильмы</Tab>
          </IconWrapper>
          <IconWrapper className={classNames('tab-user', {
              active: activeTab === 'account'
            })}>
            <Tab  onClick={handleClickTab}>Настройка аккаунта</Tab>
          </IconWrapper>
        </WrapperTabs>
        <div
          className={classNames('favorites', {
            'visually-hidden': activeTab  === 'account'
          })}
        >
          {isLoadFavoritesFilms && <GenreFilmsList films={favoritesFilms} />}
        </div>

        <div
          className={classNames('account', {
            'visually-hidden': activeTab === 'favorites'
          })}
        >
          <Account
            userName={userData && userData.name}
            userMail={userData && userData.email}
            onHandleExitUser={handleExitUser}
          />
        </div>

        <WrapperButton>
          <Button
            className='genre-films'
            type='button'
          >
            <TextButton>Показать ещё</TextButton>
          </Button>
        </WrapperButton>
      </section>
    </>
  );
}

export { UserPage };
