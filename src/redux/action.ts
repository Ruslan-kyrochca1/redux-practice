import { DATA_CONTACT } from 'src/__data__';
import { ContactDto } from 'src/types/dto/ContactDto';
import { FavoriteContactsDto } from 'src/types/dto/FavoriteContactsDto';
import { GroupContactsDto } from 'src/types/dto/GroupContactsDto';
import { RootState } from './store';
import { ThunkAction } from 'redux-thunk';

export const SET_CONTACTS_ACTION = 'SET_CONTACTS';

export const SET_GROUP_CONTACTS_ACTION = 'SET_GROUP_CONTACTS';

export const ADD_FAVORITE_CONTACT_ACTION = 'ADD_FAVORITE_CONTACT';
export const DELETE_FAVORITE_CONTACT_ACTION = 'DELETE_FAVORITE_CONTACT';
export const SET_FAVORITE_CONTACT_ACTION = 'SET_FAVORITE_CONTACT';

interface setContactsAction {
  type: typeof SET_CONTACTS_ACTION;
  payload: ContactDto[];
}

interface setGroupContactsAction {
  type: typeof SET_GROUP_CONTACTS_ACTION;
  payload: GroupContactsDto[];
}

interface addFavoriteContantAction {
  type: typeof ADD_FAVORITE_CONTACT_ACTION;
  payload: ContactDto['id'];
}

interface deleteFavoriteContantAction {
  type: typeof DELETE_FAVORITE_CONTACT_ACTION;
  payload: ContactDto['id'];
}

interface setFavoriteContantAction {
  type: typeof SET_FAVORITE_CONTACT_ACTION;
  payload: FavoriteContactsDto;
}

export const setContactsActionCreator = (contacts: ContactDto[]): setContactsAction => {
  return { type: SET_CONTACTS_ACTION, payload: contacts };
};

export const setGroupContactsActionCreator = (groupContacts: GroupContactsDto[]): setGroupContactsAction => {
  return { type: SET_GROUP_CONTACTS_ACTION, payload: groupContacts };
};

export const addFavoriteContantActionCreator = (favoriteContacts: ContactDto['id']): addFavoriteContantAction => {
  return { type: ADD_FAVORITE_CONTACT_ACTION, payload: favoriteContacts };
};
export const deleteFavoriteContantActionCreator = (favoriteContacts: ContactDto['id']): deleteFavoriteContantAction => {
  return { type: DELETE_FAVORITE_CONTACT_ACTION, payload: favoriteContacts };
};
export const setFavoriteContantActionCreator = (favoriteContacts: FavoriteContactsDto): setFavoriteContantAction => {
  return { type: SET_FAVORITE_CONTACT_ACTION, payload: favoriteContacts };
};

export const fetchContacts = (): ThunkAction<void, RootState, void, ContactUnionActionType> => async (dispatch) => {
  setTimeout(() => dispatch(setContactsActionCreator(DATA_CONTACT)), 1000);
};

export type ContactActionType = setContactsAction;
export type GroupContactActionType = setGroupContactsAction;
export type FavoriteContactsType = addFavoriteContantAction | deleteFavoriteContantAction | setFavoriteContantAction;
export type ContactUnionActionType = ContactActionType | GroupContactActionType | FavoriteContactsType;
