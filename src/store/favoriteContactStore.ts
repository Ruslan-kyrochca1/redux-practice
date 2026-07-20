import { makeAutoObservable } from 'mobx';
import { FavoriteContactsDto } from 'src/types/dto/FavoriteContactsDto';

export const favoriteContactStore = makeAutoObservable({
  favoriteContact: [] as FavoriteContactsDto,
  addContact(id: string) {
    favoriteContactStore.favoriteContact.push(id);
  },
  removeContact(id: string) {
    favoriteContactStore.favoriteContact = favoriteContactStore.favoriteContact.filter((elId) => elId !== id);
  },
});
