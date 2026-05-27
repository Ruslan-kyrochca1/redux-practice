import { GroupContactActionType, SET_GROUP_CONTACTS_ACTION } from './action';
import { DATA_GROUP_CONTACT } from 'src/__data__';

const initialState = {
  groupContact: DATA_GROUP_CONTACT,
};

export function groupContactReducer(state = initialState, action: GroupContactActionType) {
  switch (action.type) {
    case SET_GROUP_CONTACTS_ACTION:
      return { ...state, groupContact: action.payload };
    default:
      return state;
  }
}
