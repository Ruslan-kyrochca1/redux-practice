import { isSuccessResponse, Response } from 'src/utils/successResponse';
import { ContactDto } from './../types/dto/ContactDto';
import { makeAutoObservable } from 'mobx';
import { DATA_CONTACT } from 'src/__data__';

interface Store {
  contacts: ContactDto[];
  load(): void;
}

export const contactStore = makeAutoObservable<Store>({
  contacts: [],
  *load() {
    const result: Response<ContactDto[]> = yield new Promise((resolve) =>
      setTimeout(() => resolve({ success: true, data: DATA_CONTACT }), 1000)
    );

    if (isSuccessResponse(result)) {
      contactStore.contacts = result.data;
    }
  },
});
