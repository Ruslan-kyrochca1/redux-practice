import { useState } from 'react';
import { Col, Row } from 'react-bootstrap';
import { ContactCard } from 'src/components/ContactCard';
import { FilterForm, FilterFormValues } from 'src/components/FilterForm';
import { useAppSelector } from 'src/redux/hooks';

export const ContactListPage = () => {
  const contacts = useAppSelector((state) => state.contact.contacts);
  const groupContactsState = useAppSelector((state) => state.groupContact.groupContact);
  const [filteredContacts, setFilteredContacts] = useState(contacts);

  // const [contacts, setContacts] = useState<ContactDto[]>(contactsState[0]);
  const onSubmit = (fv: Partial<FilterFormValues>) => {
    // let findContacts: ContactDto[] = contactsState[0];
    let findContacts = contacts;

    if (fv.name) {
      const fvName = fv.name.toLowerCase();
      findContacts = findContacts.filter(({ name }) => name.toLowerCase().indexOf(fvName) > -1);
    }

    if (fv.groupId) {
      const groupContacts = groupContactsState.find(({ id }) => id === fv.groupId);

      if (groupContacts) {
        findContacts = findContacts.filter(({ id }) => groupContacts.contactIds.includes(id));
      }
    }

    setFilteredContacts(findContacts);
  };

  return (
    <Row xxl={1}>
      <Col className="mb-3">
        <FilterForm groupContactsList={groupContactsState} initialValues={{}} onSubmit={onSubmit} />
      </Col>
      <Col>
        <Row xxl={4} className="g-4">
          {filteredContacts.map((contact) => (
            <Col key={contact.id}>
              <ContactCard contact={contact} withLink />
            </Col>
          ))}
        </Row>
      </Col>
    </Row>
  );
};
