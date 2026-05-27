import { Col, Row } from 'react-bootstrap';
import { ContactCard } from 'src/components/ContactCard';
import { useAppSelector } from 'src/redux/hooks';

export const FavoritListPage = () => {
  const contact = useAppSelector((state) => state.contact.contacts);
  const favoriteContacts = useAppSelector((state) => state.favoriteContact.favoriteContacts);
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
};
