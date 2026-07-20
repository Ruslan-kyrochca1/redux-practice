import { Col, Row } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { GroupContactsCard } from 'src/components/GroupContactsCard';
import { Empty } from 'src/components/Empty';
import { ContactCard } from 'src/components/ContactCard';
import { contactStore } from 'src/store/contactStore';
import { groupContactStore } from 'src/store/groupContactStore';
import { observer } from 'mobx-react-lite';

export const GroupPage = observer(() => {
  const { groupId } = useParams<{ groupId: string }>();
  const contacts = contactStore.contacts;
  const groupContactsState = groupContactStore.groupContacts;
  const findGroup = groupContactsState.find(({ id }) => id === groupId);
  const filteredContact = contacts.filter(({ id }) => findGroup?.contactIds.includes(id)) ?? [];

  return (
    <Row className="g-4">
      {findGroup ? (
        <>
          <Col xxl={12}>
            <Row xxl={3}>
              <Col className="mx-auto">
                <GroupContactsCard groupContacts={findGroup} />
              </Col>
            </Row>
          </Col>
          <Col>
            <Row xxl={4} className="g-4">
              {filteredContact.map((contact) => (
                <Col key={contact.id}>
                  <ContactCard contact={contact} withLink />
                </Col>
              ))}
            </Row>
          </Col>
        </>
      ) : (
        <Empty />
      )}
    </Row>
  );
});
