import { useSelector } from 'react-redux';
import { TRootStore } from '../store/index';

const useAppSelector = useSelector.withTypes<TRootStore>();

export { useAppSelector };
