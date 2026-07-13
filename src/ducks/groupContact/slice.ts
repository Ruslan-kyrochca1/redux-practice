import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import { DATA_GROUP_CONTACT } from 'src/__data__';
import { GroupContactsDto } from 'src/types/dto/GroupContactsDto';

export const groupContactApi = createApi({
  reducerPath: 'groupContactApi',
  baseQuery: fakeBaseQuery(),
  endpoints: (builder) => ({
    getGroupContacts: builder.query<GroupContactsDto[], void>({
      async queryFn() {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        return { data: DATA_GROUP_CONTACT };
      },
    }),
  }),
});

export const { useGetGroupContactsQuery } = groupContactApi;
