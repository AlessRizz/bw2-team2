// Sezione newsletter della homepage con campo email e call to action.
// Dimostra la validazione locale senza iscrivere l'utente.
import { useState } from "react";
import ProfiloToast from "../dashboardComponents/ProfiloToast";

function Newsletter() {
    const [toast, setToast] = useState(null);
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const iscriviNewsletter = (e) => {
        e.preventDefault();
        const email = e.currentTarget.querySelector("#newsletter");
        email.setCustomValidity("");

        if (!emailRegex.test(email.value.trim())) {
            email.setCustomValidity("Inserisci un indirizzo email valido.");
        }

        if (!e.currentTarget.checkValidity()) {
            e.currentTarget.reportValidity();
            return;
        }

        setToast({
            messaggio: "Simulazione completata: nessuna iscrizione effettuata.",
            tipo: "success",
        });
        e.currentTarget.reset();
        setTimeout(() => setToast(null), 3500);
    };

    return (
        <section className="py-5">
            <ProfiloToast toast={toast} onClose={() => setToast(null)} />

            <div className="container">
                <div className="row g-4 align-items-center">
                    <div className="col-12 col-lg-7 d-flex align-items-center gap-3">
                        <i className="bi bi-envelope fs-1 text-secondary"></i>

                        <div>
                            <h2 className="h4 text-light">
                                Newsletter dimostrativa
                            </h2>
                            <p className="mb-0">
                                Prova il modulo con un indirizzo di esempio. Non viene salvato né inviato.
                            </p>
                        </div>
                    </div>

                    <div className="col-12 col-lg-5">
                        <form
                            className="d-flex"
                            onSubmit={iscriviNewsletter}
                            noValidate
                        >
                            <div className="form-floating flex-fill">
                                <input
                                    className="form-control rounded-end-0"
                                    type="email"
                                    id="newsletter"
                                    placeholder=" "
                                    onInput={(e) =>
                                        e.target.setCustomValidity("")
                                    }
                                    required
                                />
                                <label htmlFor="newsletter">Email di esempio</label>
                            </div>

                            <button className="btn btn-secondary rounded-start-0">
                                Prova il modulo
                            </button>
                        </form>

                        <p className="small text-light opacity-75 mt-2 mb-0">
                            Non usare il tuo indirizzo reale. Nessuna email verrà inviata.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Newsletter;
