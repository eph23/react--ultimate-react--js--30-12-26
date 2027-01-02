function Header() {
    return (
        <div className="header">
            <h1>Dev Profile</h1>
        </div>
    );
}

function Avatar() {
    return <img src="PP.jpg" className="avatar" alt="" />;
}

function Skill(props) {
    return (
        <div className="skill" style={{ backgroundColor: props.bgc }}>
            <span>{props.skill}</span>
            <span>{props.emoji}</span>
        </div>
    );
}

function Skills() {
    return (
        <div className="skill-list">
            <Skill skill="React" emoji="🌐" bgc="#2662EA" />
            <Skill skill="JavaScript" emoji="💪" bgc="#EFD81D" />
            <Skill skill="CSS" emoji="✅" bgc="#FF3B00" />
            <Skill skill="HTML" emoji="🎯" bgc="#60DAFB" />
        </div>
    );
}

function Data() {
    return (
        <div className="data">
            <h2>Ephraim S.</h2>
            <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Pariatur repellat temporibus exercitationem sed? Consectetur
                corrupti culpa, eveniet, quisquam quos consequatur similique
                quasi error vitae, veritatis commodi? Inventore qui fugit illo.
            </p>
            <Skills />
        </div>
    );
}

function Card() {
    return (
        <div className="card">
            <Avatar />
            <Data />
        </div>
    );
}

function App() {
    return (
        <div className="container">
            <Header />
            <Card />
        </div>
    );
}

export default App;
