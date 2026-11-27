import { useState } from "react";
import { UserPhoto } from "../hooks/usePhotoGallery";

const usePhotoAssignment = (initialTickets: any[]) => {
  const [tickets, setTickets] = useState(initialTickets);

  const assignPhotoToTicket = (photo: UserPhoto, ticketId: number) => {
    setTickets((prevTickets) =>
      prevTickets.map((ticket) =>
        ticket.id === ticketId
          ? { ...ticket, featureImage: photo?.webviewPath || "" }
          : ticket
      )
    );
  };

  return { tickets, assignPhotoToTicket };
};

export default usePhotoAssignment;
