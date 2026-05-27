import { ADD_FAVORITE_CONTACT_ACTION, DELETE_FAVORITE_CONTACT_ACTION, FavoriteContactsType, SET_FAVORITE_CONTACT_ACTION } from './action';
import { FavoriteContactsDto } from 'src/types/dto/FavoriteContactsDto';
import { ContactDto } from 'src/types/dto/ContactDto';

const initialState = {
  favoriteContacts: [] as FavoriteContactsDto,
};

export function favoriteContactReducer(state = initialState, action: FavoriteContactsType) {
  switch (action.type) {
    case ADD_FAVORITE_CONTACT_ACTION:
      return {
        ...state,
        favoriteContacts: action.payload,
      };
    case DELETE_FAVORITE_CONTACT_ACTION:
      return {
        ...state,
        favoriteContacts: state.favoriteContacts.filter((id: ContactDto['id']) => id !== action.payload),
      };
    case SET_FAVORITE_CONTACT_ACTION:
      return {
        ...state,
        favoriteContacts: action.payload,
      };
    default:
      return state;
  }
}
