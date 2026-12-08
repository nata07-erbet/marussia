import { useDispatch } from "react-redux";
import { TAppDispatch } from '../store/index';

const useAppDispatch = useDispatch.withTypes<TAppDispatch>();

export { useAppDispatch }