function Pizza() {
    return (
        <div>
            <img src="pizzas/focaccia.jpg" alt="" />
            <h2>Focaccia</h2>
            <p>Bread with italian olive oil and rosemary</p>
        </div>
    );
}

function App() {
    return (
        <div>
            <h1>Hello</h1>
            <Pizza />
            <Pizza />
            <Pizza />
        </div>
    );
}

export default App;
