// Sezione hero della homepage con titolo e barra di ricerca.
// Delega tutta la logica della ricerca al componente HeroSearchForm.
import HeroSearchForm from "./heroComponents/HeroSearchForm";
import ListCategories from "./ListCategories";
import { SearchProvider } from "../../context/SearchContext";
import { useEvents } from "../../context/EventsContext";
import logo from "../../assets/img/logo.png";
function Hero() {
    const { eventi } = useEvents();
    const categorie = [...new Set(eventi.map((evento) => evento.category))]
        .filter(Boolean)
        .sort();

    return (
        <section className="hero-section text-center py-5 d-flex align-items-center justify-content-center flex-column gap-3">
            <img src={logo} alt="EventiHub" className="hero-logo" />

            <h1 className="display-3 fw-bold text-light mb-2 mt-5">
                Vivi momenti <br /> che restano.
            </h1>

            <div className="container pb-4">
                <p className="lead text-light fw-semibold mb-5 py-4">
                    Demo di un progetto di gruppo. <br /> Esplora il catalogo e prova una prenotazione senza pagamenti.
                </p>

                <SearchProvider>
                    <HeroSearchForm />
                </SearchProvider>

                {categorie.length > 0 && (
                    <div className="d-flex flex-column gap-3 mt-5 pt-5">
                        <span className="h3">Scopri le nostre categorie</span>
                        <ListCategories categorie={categorie} />
                    </div>
                )}
            </div>
        </section>
    );
}

export default Hero;
