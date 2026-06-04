function PlaceCard(props) {
  return (
    <div className="tour-card-item">
      <div className="tour-image-box">
        <img src={props.image} alt={props.name} />
        <span className="tour-tag">{props.type}</span>
      </div>

      <div className="tour-detail-box">
        <h2 className="tour-name">{props.name}</h2>
        <p className="tour-location">📍 จังหวัด: {props.province}</p>
        <p className="tour-desc">{props.description}</p>
      </div>
    </div>
  );
}

export default PlaceCard;