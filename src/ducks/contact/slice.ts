import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import { DATA_CONTACT } from 'src/__data__';
import { ContactDto } from 'src/types/dto/ContactDto';

export const contactApi = createApi({
  reducerPath: 'contactApi',
  baseQuery: fakeBaseQuery(),
  endpoints: (builder) => ({
    getContacts: builder.query<ContactDto[], void>({
      async queryFn() {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        return { data: DATA_CONTACT };
      },
    }),
  }),
});

export const { useGetContactsQuery } = contactApi;
