import { applyMiddleware, combineReducers, createStore } from 'redux';
import { contactReducer } from './contactReducer';
import { favoriteContactReducer } from './favoriteContactReducer';
import { groupContactReducer } from './groupContactReducer';
import { thunk } from 'redux-thunk';

const rootReducer = combineReducers({
  contact: contactReducer,
  favoriteContact: favoriteContactReducer,
  groupContact: groupContactReducer,
});

export const store = createStore(rootReducer, undefined, applyMiddleware(thunk));

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
