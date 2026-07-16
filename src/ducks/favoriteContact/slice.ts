import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ContactDto } from 'src/types/dto/ContactDto';

interface FavoriteContactState {
  favoriteContacts: ContactDto['id'][];
}

const initialState: FavoriteContactState = {
  favoriteContacts: [],
};

const favoriteContactsSlice = createSlice({
  name: 'favoriteContacts',
  initialState,
  reducers: {
    addContact(state, action: PayloadAction<ContactDto['id']>) {
      state.favoriteContacts.push(action.payload);
    },
    removeContact(state, action: PayloadAction<ContactDto['id']>) {
      state.favoriteContacts = state.favoriteContacts.filter((id) => id !== action.payload);
    },
  },
});

export const favoriteContactReducer = favoriteContactsSlice.reducer;
export const { addContact, removeContact } = favoriteContactsSlice.actions;
