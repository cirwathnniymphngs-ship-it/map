import "./App.css";
import places from "./data/places";
import PlaceCard from "./components/PlaceCard";

function App() {
  return (
    <div className="main-container">
      <header className="page-header">
        <h1 className="page-title">สถานที่ท่องเที่ยวในจังหวัดของฉัน ✨</h1>
        <p className="page-subtitle">แสดงข้อมูลด้วย React Props, map และ Component</p>
      </header>

      <div className="cards-wrapper">
        {places.map((place) => (
          <PlaceCard
            key={place.id}
            name={place.name}
            province={place.province}
            type={place.type}
            description={place.description}
            image={place.image}
          />
        ))}
      </div>
    </div>
  );
}

export default App;