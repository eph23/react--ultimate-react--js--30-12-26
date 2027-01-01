function Header() {
    return <h1>Fast React Pizza Co</h1>;
}

function Pizza() {
    return (
        <div>
            <img src="pizzas/focaccia.jpg" alt="" />
            <h2>Focaccia</h2>
            <p>Bread with italian olive oil and rosemary</p>
        </div>
    );
}

function Menu() {
    return (
        <div>
            <h2>Our menu</h2>
            <Pizza />
        </div>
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
        <div>
            <Header />
            <Menu />
            <Footer />
        </div>
    );
}

export default App;
