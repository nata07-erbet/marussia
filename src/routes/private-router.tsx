import { ReactNode, useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router';
import { AppRoutes } from '../const/const';
import { useAppSelector } from '../hooks/useAppSelector';
import { selectIsAuthenticated } from '../store/slices/auth-slice';

function PrivateRouter({ children }: { children?: ReactNode }) {
  const navigate = useNavigate();

  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate(AppRoutes.Main);
    }
  });

  return (
    <>
      <Outlet />
    </>
  );
}

export { PrivateRouter };
