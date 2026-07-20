import { observer } from 'mobx-react-lite';
import { Col, Row } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { ContactCard } from 'src/components/ContactCard';
import { Empty } from 'src/components/Empty';
import { contactStore } from 'src/store/contactStore';

export const ContactPage = observer(() => {
  const { contactId } = useParams<{ contactId: string }>();
  const contacts = contactStore.contacts;
  const contact = contacts.find(({ id }) => id === contactId);
  return (
    <Row xxl={3}>
      <Col className={'mx-auto'}>{contact ? <ContactCard contact={contact} /> : <Empty />}</Col>
    </Row>
  );
});
