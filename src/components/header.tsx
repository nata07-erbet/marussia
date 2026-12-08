import styled from 'styled-components';
import { useLocation, useNavigate } from 'react-router';
import { AppRoutes, NavMap } from '../const/const';
import { Search } from './search/search';
import classNames from 'classnames';
import { AuthPopUp } from '../components/pop-up/auth-pop-up';
import { RegisterPopUp } from '../components/pop-up/register-pop-up';
import { SuccessPopUp } from '../components/pop-up/success-pop-up';
import { useAuthModal } from '../hooks/useAuthModal';
import { useRegistrationModal } from '../hooks/useRegistrationModal';
import { useSuccessModal } from '../hooks/useSuccessModal';
import { useAppSelector } from '../hooks/useAppSelector';
import {
  selectIsAuthenticated,
  selectProfileData
} from '../store/slices/auth-slice';

const HeaderComp = styled.header`
  height: 96px;
  padding: 24px 0px;
  backdrop-filter: blur(20px);
`;

const HeaderContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const List = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 40px;
`;

const Logo = styled.a`
  width: 143px;
  height: 31px;
`;

const LinkNav = styled.a`
  text-decoration: none;
  font-family: 'Play', sans-serif, 'Open Sans', sans-serif;
  font-weight: 400;
  font-size: 24px;
  line-height: 133%;
  color: #fff;
`;

function Header() {
  const location = useLocation();
  const navigate = useNavigate();

  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const profileData = useAppSelector(selectProfileData);

  console.log(isAuthenticated, profileData);

  const classNavUser = classNames({
    'nav-list__item-link': true,
    active: isAuthenticated
  });

  const {
    showPopUpSuccess,
    isShowSuccessPopUp,
    handleClickEnterSuccess,
    handleClosePopUpSuccess
  } = useSuccessModal({
    onSignUp: () => {
      showPopUpAuth();
    }
  });

  const {
    showPopUpRegistration,
    isShowPopUpRegister,
    handleClosePopUpRegister,
    handleClickAuthPass,
    handleRegisterSubmit
  } = useRegistrationModal({
    onSubmitSuccess: () => {
      showPopUpSuccess();
    },
    onSubmitError: () => console.log('error')
  });

  const {
    postLogin,
    showPopUpAuth,
    isShowPopUpAuth,
    handleClosePopUpAuth,
    handleAuthSubmit,
    handleClickRegistration
  } = useAuthModal({
    onClickRegistration: () => {
      showPopUpRegistration();
    }
  });

  const handleClickEnter = () => {
    if (!isAuthenticated) {
      showPopUpAuth();
    } else {
      navigate(AppRoutes.User);
    }
  };

  return (
    <>
      <HeaderComp className='page-header'>
        <div className='page-header__ wrapper wrapper'>
          <HeaderContainer className='page-header__container'>
            <Logo
              className='page-header__logo'
              href={AppRoutes.Main}
            >
              <img src='/assets/marussia-white.png' />
            </Logo>
            <nav className='page-header__nav header-navigation'>
              <List className='header-navigation__list nav-list list-reset'>
                {NavMap.map((nav) => {
                  const classNavItem = classNames({
                    'nav-list__item-link': true,
                    active:
                      location.pathname === nav.to ||
                      location.pathname.startsWith(`${nav.to}/`)
                  });
                  return (
                    <li
                      className='nav-list__item'
                      key={nav.name}
                    >
                      <LinkNav
                        className={classNavItem}
                        href={nav.to}
                      >
                        {nav.name}
                      </LinkNav>
                    </li>
                  );
                })}
              </List>
            </nav>
            <Search />
            <LinkNav
              className={classNavUser}
              onClick={handleClickEnter}
            >
              {isAuthenticated ? `${profileData?.name}` : 'Войти'}
            </LinkNav>
          </HeaderContainer>
        </div>
      </HeaderComp>
      <AuthPopUp
        isActive={isShowPopUpAuth}
        onClose={handleClosePopUpAuth}
        onSubmit={handleAuthSubmit}
        onClickRegistration={handleClickRegistration}
        postLogin={postLogin}
      />
      <RegisterPopUp
        isActive={isShowPopUpRegister}
        onClose={handleClosePopUpRegister}
        onClickAuthPass={handleClickAuthPass}
        onSubmit={handleRegisterSubmit} /// ????
      />
      <SuccessPopUp
        isActive={isShowSuccessPopUp}
        onClose={handleClosePopUpSuccess}
        onClickEnterSuccess={handleClickEnterSuccess}
      />
    </>
  );
}

export { Header };
