import { useEffect, useState } from 'react';
import styled from 'styled-components';
import classNames from 'classnames';
import { useNavigate } from 'react-router';
import {
  useGetProfileQuery,
  usePostLogoutMutation
} from '../services/auth-api';
import { useGetFavoritesQuery } from '../services/favorites-api';
import { GenreFilmsList } from '../components/genre-films-list';
import { Account } from '../components/account';
import { AppRoutes } from '../const/const';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { setIsAuthenticated } from '../store/slices/auth-slice';
import { Tabs } from '../components/tabs';
import { Favorite, User } from '../images/icons';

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

const WrapperButton = styled.div`
  display: flex;
  justify-content: space-around;
  margin-top: 64px;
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

  const { data: favoritesFilms, isSuccess: isLoadFavoritesFilms } =
    useGetFavoritesQuery();

  const [activeTab, setActiveTab] = useState<string>('favorites');

  const { data: userData } = useGetProfileQuery();
  const [postLogout, { isSuccess }] = usePostLogoutMutation();

  const handleExitUser = () => {
    postLogout();
  };

  useEffect(() => {
    if (isSuccess) {
      navigate(AppRoutes.Main);
      dispatch(setIsAuthenticated(false));
    }
  });

  return (
    <>
      <section className='genre-films'>
        <TitleOfGenre className='genre-films__title'>Мой аккаунт</TitleOfGenre>
        <Tabs
          tabs={[
            {
              id: 'favorites',
              icon: <Favorite />,
              children: 'Избранное'
            },
            {
              id: 'account',
              icon: <User />,
              children: 'Аккаунт'
            }
          ]}
          onTabChange={setActiveTab}
          defaultTabId={activeTab}
        ></Tabs>
        <div
          className={classNames('favorites', {
            'visually-hidden': activeTab === 'account'
          })}
        >
          {(isLoadFavoritesFilms && activeTab === 'favorites') && (
            <GenreFilmsList films={favoritesFilms} />
          )}
        </div>

        <div
          className={classNames('account', {
            'visually-hidden': activeTab === 'favorites'
          })}
        >
          {activeTab === 'account' && (
            <Account
              userName={userData && userData.name}
              userMail={userData && userData.email}
              onHandleExitUser={handleExitUser}
            />
          )}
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
