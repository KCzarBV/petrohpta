import './App.css';

function App() {
  return (
    <>
      <header>
        <div className="container">
          <p className="logo">Aviacion Comercial!</p>
          <nav>
            <a href="#hero">INICIO</a>
            <a href="#boeing">BOEING</a>
            <a href="#airbus">AIRBUS</a>
            <a href="#">AVIONES</a>
          </nav>
        </div>
      </header>

      <section id="hero">
        <h1>Los Principales Fabricantes <br /> de Aviones</h1>
      </section>

      <section id="boeing">
        <div className="container">
          <div className="img-container"></div>
          <div className="textoboeing">
            <h2>BOEING</h2>
            <p>
              Boeing es una compañía aeroespacial global líder, reconocida mundialmente por su papel fundamental en
              la industria de la aviación, su principal fabricación son los aviones comerciales: Desde los icónicos
              747 y los modernos Boeing 777, hasta el popular 737, Boeing es uno de los principales productores de
              aeronaves de pasajeros y carga que conectan el mundo.
            </p>
          </div>
        </div>
      </section>

      <section id="aviones-boeing">
        <div className="container">
          <h2>Principales Aviones de Boeing</h2>
          <div className="cartasboeing">
            <div className="carta">
              <h3>Boeing 737</h3>
            </div>
            <div className="carta">
              <h3>Boeing 747</h3>
            </div>
            <div className="carta">
              <h3>Boeing 777</h3>
            </div>

            div <div className="infoboeing"></div>



          </div>
        </div>
      </section>

      <section id="airbus">
        <div className="container">
          <div className="img-container-airbus"></div>
          <div className="textoairbus">
            <h2>AIRBUS</h2>
            <p>
              Airbus es un conglomerado aeroespacial europeo líder, reconocido como uno de los mayores fabricantes
              de aeronaves a nivel mundial y el principal productor de aviones de transporte de pasajeros. Fundada en
              1970, la empresa ha crecido hasta convertirse en un competidor directo de Boeing en el mercado de la
              aviación.
            </p>
          </div>
        </div>
      </section>

      <section id="aviones-airbus">
        <div className="container">
          <h2>Principales Aviones de Airbus</h2>
          <div className="cartasairbus">
            <div className="carta">
              <h3>Airbus 320</h3>

            </div>
            <div className="carta">
              <h3>Airbus 330</h3>

            </div>
            <div className="carta">
              <h3>Airbus 380</h3>

            </div>

          </div>
        </div>
      </section>
      <footer>
        <div className="container">
          <p>&copy; CesarGonzalez</p>
        </div>
      </footer>
    </>
  );
}

export default App;
