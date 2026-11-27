import usePhotoAssignment from '../hooks/usePhotoAssignment';
import {
  IonContent,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonImg,
  IonItemSliding,
  IonItemOptions,
  IonItemOption,
  IonButton,
  IonSelect,
  IonSelectOption,
} from '@ionic/react';
import { usePhotoGallery, UserPhoto } from '../hooks/usePhotoGallery';
import placeholder from "../../public/assets/placeholder.png";

import './HomePage.css';  // Create this file for custom CSS
const initialTickets = [
  { id: 1, title: 'Möhringer Straße', date: '2024-10-12', description: 'Dusche muss neu gefliest werden...', featureImage: '', createdAt: '2024-10-12' },
  { id: 2, title: 'Möhringer Straße', date: '2024-10-11', description: 'Lampe befestigen...', featureImage: '', createdAt: '2024-10-11' },
  { id: 3, title: 'Seyfferstraße', date: '2024-10-10', description: 'Fassade reinigen...', featureImage: '', createdAt: '2024-10-10' },
  { id: 4, title: 'Böhmerstraße', date: '2024-10-09', description: 'Gartenarbeit...', featureImage: '', createdAt: '2024-10-09' },
];

const HomePage = () => {
  const { photos } = usePhotoGallery();
  const { tickets, assignPhotoToTicket } = usePhotoAssignment(initialTickets);

  const topTickets = tickets.slice(0, 2); // First two tickets

  return (
    <IonContent>
      {/* Display the first two tickets with sliding options */}
      {topTickets.map((ticket, index) => (
        <IonItemSliding key={ticket.id}>
          <IonItemOptions side="end">
            <IonItemOption color="primary" onClick={() => console.log('Status clicked')}>
              Status
            </IonItemOption>
            <IonItemOption color="secondary" onClick={() => console.log('Zuweisen clicked')}>
              Zuweisen
            </IonItemOption>
          </IonItemOptions>

          <IonCard className="ticket-card" style={{ backgroundColor: index === 0 ? 'blue' : 'yellow' }}>
            <IonGrid>
              <IonRow>
                <IonCol size="4">
                  <IonImg src={ticket.featureImage || '/assets/placeholder.png'} className="ticket-image" />
                </IonCol>
                <IonCol size="8">
                  <IonCardHeader>
                    <IonCardTitle style={{ color: 'white' }}>{ticket.title}</IonCardTitle>
                    <IonCardSubtitle style={{ color: 'white' }}>{ticket.date}</IonCardSubtitle>
                  </IonCardHeader>
                  <IonCardContent style={{ color: 'white' }}>{ticket.description}</IonCardContent>

                  {/* Photo Selector */}
                  <IonSelect placeholder="Assign Photo" onIonChange={(e) => assignPhotoToTicket(e.detail.value, ticket.id)}>
                    {photos.map((photo, index) => (
                      <IonSelectOption key={index} value={photo}>
                        <IonImg src={photo.webviewPath} className="thumbnail" />
                      </IonSelectOption>
                    ))}
                  </IonSelect>
                </IonCol>
              </IonRow>
            </IonGrid>
          </IonCard>
        </IonItemSliding>
      ))}

      {/* Grid of Other Tickets */}
      <IonGrid>
        <IonRow>
          {tickets.slice(2).map((ticket) => (
            <IonCol size="6" key={ticket.id}>
              <IonCard>
                <IonImg src={ticket.featureImage || placeholder} />
                <IonCardHeader>
                  <IonCardTitle>{ticket.title}</IonCardTitle>
                </IonCardHeader>
              </IonCard>
            </IonCol>
          ))}
        </IonRow>
      </IonGrid>
    </IonContent>
  );
};

export default HomePage;
