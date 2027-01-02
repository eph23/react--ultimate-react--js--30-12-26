function Header() {
    return (
        <header className="header">
            <h1>Fast React Pizza Co</h1>;
        </header>
    );
}

function Pizza(props) {
    console.log(props);

    return (
        <div className="pizza">
            <img src={props.photoName} alt={props.name} />
            <div>
                <h3>{props.name}</h3>
                <p>{props.ingredients}</p>
                <span>{props.price}</span>
            </div>
        </div>
    );
}

function Menu() {
    return (
        <main className="menu">
            <h2>Our menu</h2>
            <div className="pizzas">
                <Pizza
                    name="Focaccia"
                    ingredients="Bread with italian olive oil and rosemary"
                    photoName="pizzas/focaccia.jpg"
                    price={10}
                />
                <Pizza
                    name="Pizza Funghi"
                    ingredients="Tomato, mozarella, mushrooms, and onion"
                    photoName="pizzas/funghi.jpg"
                    price={12}
                />
            </div>
        </main>
    );
}

function Footer() {
    const hour = new Date().getHours();
    const openHour = 12;
    const closeHour = 22;

    const isOpen = hour >= openHour && hour <= closeHour;

    return (
        <footer>{new Date().toLocaleTimeString()} We're currently open</footer>
    );
}

function App() {
    return (
        <div className="container">
            <Header />
            <Menu />
            <Footer />
        </div>
    );
}

export default App;
