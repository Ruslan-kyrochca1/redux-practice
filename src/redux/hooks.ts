import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import { RootState } from './store';
import { ThunkDispatch } from 'redux-thunk';
import { ContactUnionActionType } from './action';

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export const useAppDispatch = useDispatch<ThunkDispatch<RootState, void, ContactUnionActionType>>;
