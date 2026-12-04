const highlights = [
    { icon: "bi-calendar2-event", title: "Catalogo", text: "Esplora gli eventi di esempio" },
    { icon: "bi-search", title: "Filtri", text: "Cerca per categoria, data o luogo" },
    { icon: "bi-ticket-perforated", title: "Prenotazioni", text: "Prova il flusso senza pagare" },
    { icon: "bi-people-fill", title: "Dashboard", text: "Gestisci eventi e iscrizioni" },
];

export default function DemoHighlights() {
    return (
        <section className="py-4" aria-label="Funzionalità dimostrative">
            <div className="container">
                <div className="card bg-soft-dark border-0 shadow-sm rounded-4">
                    <div className="card-body py-4 px-3">
                        <div className="row g-4 justify-content-center align-items-center">
                            {highlights.map(({ icon, title, text }) => (
                                <div key={title} className="col-6 col-lg-3">
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 p-3">
                                            <i className={`bi ${icon} text-primary fs-4`} aria-hidden="true"></i>
                                        </div>
                                        <div>
                                            <span className="h5 fw-bold m-0 text-white">{title}</span>
                                            <p className="small text-light m-0">{text}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
