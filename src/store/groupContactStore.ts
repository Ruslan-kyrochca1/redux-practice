import { makeAutoObservable } from 'mobx';
import { DATA_GROUP_CONTACT } from 'src/__data__';
import { GroupContactsDto } from 'src/types/dto/GroupContactsDto';
import { isSuccessResponse, Response } from 'src/utils/successResponse';

interface Store {
  groupContacts: GroupContactsDto[];
  load(): void;
}

export const groupContactStore = makeAutoObservable<Store>({
  groupContacts: [],
  *load() {
    const result: Response<GroupContactsDto[]> = yield new Promise((resolve) =>
      setTimeout(() => resolve({ success: true, data: DATA_GROUP_CONTACT }), 1000)
    );
    if (isSuccessResponse(result)) {
      groupContactStore.groupContacts = result.data;
    }
  },
});
