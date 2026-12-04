import img1 from "../../assets/img/1.webp";
import img2 from "../../assets/img/2.webp";
import img3 from "../../assets/img/3.webp";
import img4 from "../../assets/img/4.webp";

export const feedbacks = [
    {
        text: "Con EventHub ho scoperto tanti eventi interessanti vicino a me. Piattaforma semplice e veloce da usare.",
        name: "Giacomo S.",
        city: "Milano",
        image: img1,
    },
    {
        text: "EventHub ha una grafica moderna e permette di trovare eventi in pochi clic.",
        name: "Giulia R.",
        city: "Roma",
        image: img2,
    },
    {
        text: "Organizzare eventi su EventHub e' stato davvero intuitivo. Ottima gestione dei partecipanti.",
        name: "Marco M.",
        city: "Napoli",
        image: img3,
    },
    {
        text: "Esperienza molto positiva con EventHub, sia come partecipante che come organizzatrice.",
        name: "Simona B.",
        city: "Palermo",
        image: img4,
    },
];

export const homeSteps = [
    {
        icon: "bi-heart-fill",
        title: "1. Scopri",
        text: "Trova eventi che ti interessano vicino a te.",
    },
    {
        icon: "bi-ticket-fill",
        title: "2. Partecipa",
        text: "Prenota posti dalla scheda di un evento.",
    },
    {
        icon: "bi-stars",
        title: "3. Vivi l'esperienza",
        text: "Goditi l'evento e crea ricordi indimenticabili.",
    },
    {
        icon: "bi-share-fill",
        title: "4. Condividi",
        text: "Condividi le tue esperienze e ispira gli altri.",
    },
];

export const faqItems = [
    {
        id: "tickets",
        question: "Come posso prenotare un posto?",
        answer: "Apri un evento, accedi e seleziona Registrati. Scegli il numero di posti e conferma la prenotazione.",
    },
    {
        id: "payments",
        question: "La demo accetta pagamenti?",
        answer: "No. I prezzi sono dimostrativi e la prenotazione non effettua alcun addebito.",
    },
    {
        id: "publish",
        question: "Come posso pubblicare il mio evento?",
        answer: "Con un account abilitato come organizzatore, apri la dashboard e compila la scheda del nuovo evento.",
    },
    {
        id: "price",
        question: "Cosa indicano i prezzi nel catalogo?",
        answer: "Il catalogo mostra esempi di eventi gratuiti e con un prezzo indicativo. Nessun prezzo viene incassato dalla demo.",
    },
];
