import { DATA_CONTACT } from 'src/__data__';
import { ContactActionType, SET_CONTACTS_ACTION } from './action';
const initialState = {
  contacts: DATA_CONTACT,
};

export function contactReducer(state = initialState, action: ContactActionType) {
  switch (action.type) {
    case SET_CONTACTS_ACTION:
      return { ...state, contact: action.payload };
    default:
      return state;
  }
}
