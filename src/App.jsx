import "./App.css";
import logo from "./assets/logo.jpg";
import profil from "./assets/profil.jpg";

const services = [
  {
    title: "Társasházkezelés",
    text: "Biztonságos és gazdaságos üzemeltetés, gyors reagálás a műszaki, pénzügyi és emberi feladatokra."
  },
  {
    title: "Közös képviselet",
    text: "Tulajdononkénti, pontos elszámolás, átlátható költségek és megbízható pénzkezelés."
  },
  {
    title: "Kintlevőség-kezelés",
    text: "Fizetési felszólítás, fizetési meghagyás, végrehajtás és jelzálog – következetes kintlévőség-kezelés."
  },
  {
    title: "Pályázat-figyelés",
    text: "Folyamatos önkormányzati és fővárosi pályázatfigyelés, eredmények bemutatása a közgyűlésen."
  },
  {
    title: "Átlátható könyvelés",
    text: "Előző évi elszámolás és következő évi terv készítése, egyeztetés a Számvizsgáló Bizottsággal."
  },
  {
    title: "Alapító okirat, házirend",
    text: "Okiratok felülvizsgálata, módosítási javaslatok, hiányzó dokumentumok elkészítése és közgyűlési előterjesztés."
  },
  {
    title: "Jogi képviselet",
    text: "Felkészült jogászi háttér garanciális, szavatossági és társasházi jogi ügyekhez."
  },
  {
    title: "Biztosítások",
    text: "Kedvezményes lakás- és társasházi biztosítási ajánlatok az általunk kezelt házaknak és új partnereknek."
  },
  {
    title: "24 órás rendelkezésre állás",
    text: "Telefonon 24/7 elérhetőség, emellett e-mailes kapcsolattartás."
  },
  {
    title: "Megbízható munkatársak",
    text: "Szigorú felvételi követelmények, bizalomra és hatékonyságra építve."
  },
  {
    title: "Folyamatos karbantartás",
    text: "Közös helyiségek rendszeres ellenőrzése, hiba esetén azonnali intézkedés."
  }
];

export default function App() {
  return (
    <div className="page">
      <header className="nav">
        <div className="brand">
          <span>Vilmos Társasházkezelés</span>
        </div>
        <nav>
          <a href="#szolgaltatasok">Szolgáltatások</a>
          <a href="#bemutatkozas">Bemutatkozás</a>
          <a href="#ajanlat">Ajánlatkérés</a>
          <a href="#kapcsolat">Kapcsolat</a>
        </nav>
        <div className="logo-slot">
          <img src={logo} alt="Vilmos Társasházkezelés logó" />
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-bg" />
          <div className="hero-content">
            <p className="eyebrow">Budapest &amp; Pest megye</p>
            <h1>Társasházkezelés aranyfokozaton</h1>
            <p className="lead">
              Fiatal, agilis közös képviselet modern szemlélettel, átlátható pénzügyekkel és azonnali reagálással.
            </p>
            <div className="cta">
              <a className="btn primary" href="mailto:vilmos.tarsashazkezeles@gmail.com">
                Ajánlatkérés e-mailben
              </a>
              <a className="btn ghost" href="#bemutatkozas">
                Ismerjen meg
              </a>
            </div>
          </div>
        </section>

        <section id="szolgaltatasok" className="section">
          <div className="section-head">
            <p className="eyebrow">Szolgáltatások</p>
            <h2>Teljeskörű közös képviselet</h2>
            <p className="muted">Műszaki, pénzügyi és jogi háttér egy kézben, átlátható működéssel.</p>
          </div>
          <div className="service-grid">
            {services.map((s, i) => (
              <article key={i} className="card">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="bemutatkozas" className="section about">
          <div className="about-photo">
            <div className="photo-frame">
              <img src={profil} alt="Cseh Vilmos" />
            </div>
            <div className="badge">
              Cseh Vilmos
              <br />
              Ügyintéző
            </div>
          </div>
          <div className="about-text">
            <p className="eyebrow">Bemutatkozás</p>
            <h2>Fiatal lendület, stabil háttér</h2>
            <p>
              Fiatal és agilis közös képviselőként célom, hogy új szemléletet hozzak a társasházkezelés világába. Hiszem,
              hogy a fiatalság és a modern megközelítés kulcsfontosságú abban, hogy a közös képviselet átláthatóbb,
              hatékonyabb és gördülékenyebb legyen minden lakó számára.
            </p>
            <p>
              Családi vállalkozásban dolgozom, ahol a szakmai tapasztalat és a pénzügyi háttér több mint húsz évnyi
              társasházi könyvelési tapasztalatra épül. Én, Cseh Vilmos, a napi ügyintézést, a lakókkal való
              kapcsolattartást és a korszerű működés megvalósítását viszem fiatalos lendülettel és elhivatottsággal.
            </p>
            <p>
              Budapest területén és Pest megyében kis- és közepes méretű, új vagy régebbi társasházak kezelését vállalom.
              Fontos számomra, hogy minden ház megkapja a figyelmet, amit megérdemel – nem csak adminisztrációt, hanem
              valódi gondoskodást, gyors ügyintézést és átlátható működést.
            </p>
            <p>
              Ha Ön is olyan közös képviselőt keres, aki fiatalos energiával, de stabil szakmai háttérrel dolgozik,
              örömmel állok rendelkezésére!
            </p>
          </div>
        </section>

        <section id="ajanlat" className="section cta-block">
          <div>
            <p className="eyebrow">Ajánlatkérés</p>
            <h2>Kérjen személyre szabott ajánlatot</h2>
            <p className="muted">Pár sorban írja meg a ház igényeit, válaszolok még ma.</p>
          </div>
          <a className="btn primary large" href="mailto:vilmos.tarsashazkezeles@gmail.com">
            Ajánlatkérés e-mailben
          </a>
        </section>
      </main>

      <footer id="kapcsolat" className="footer">
        <div className="emptyarea1"></div>
        <div className="emptyarea2"></div>
        <div className="emptyarea3"></div>

        <div className="footer-logo">
          <img src={logo} alt="Vilmos logó" />
        </div>

        <div className="footer-info">
          <h3>Kapcsolat</h3>
          <p>Cégnév: Vilmos Tarsashazkezeles e.v</p>
          <p>Ügyintéző: Cseh Vilmos</p>
          <p>
            Telefon: <a href="tel:+36703280439">+36 70 328 0439</a>
          </p>
          <p>
            E-mail: <a href="mailto:vilmos.tarsashazkezeles@gmail.com">vilmos.tarsashazkezeles@gmail.com</a>
          </p>
        </div>

        <div className="emptyarea4"></div>

        <div className="emptyarea5"></div>
        

        <div className="footer-note">Átlátható, modern közös képviselet – Budapest és Pest megye</div>

        <div className="emptyarea6"></div>
      </footer>
    </div>
  );
}
