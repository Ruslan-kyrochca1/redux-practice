import { Col, Row } from 'react-bootstrap';
import { ContactCard } from 'src/components/ContactCard';
import { useGetContactsQuery } from 'src/ducks/contact';
import { useAppSelector } from 'src/ducks/hooks';

export const FavoritListPage = () => {
  const { data: contact = [] } = useGetContactsQuery();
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
