import { observer } from 'mobx-react-lite';
import { Col, Row } from 'react-bootstrap';
import { ContactCard } from 'src/components/ContactCard';
import { contactStore } from 'src/store/contactStore';
import { favoriteContactStore } from 'src/store/favoriteContactStore';

export const FavoritListPage = observer(() => {
  const contact = contactStore.contacts;
  const favoriteContacts = favoriteContactStore.favoriteContact;
  const filterContact = contact.filter(({ id }) => favoriteContacts.includes(id));
  return (
    <Row xxl={4} className="g-4">
      {filterContact.map((contact) => (
        <Col key={contact.id}>
          <ContactCard contact={contact} withLink />
        </Col>
      ))}
    </Row>
  );
});
