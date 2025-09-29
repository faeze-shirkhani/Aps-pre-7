function Pokecard({ id, name, type, image }) {
  return (
    <div className="container" id={id} style={{width : 200, height : 250, background : "gray", borderRadius : 10, display: "flex", justifyContent: "center", alignItems: "center"}}>
      <div className="card-body" style={{display: "flex", flexDirection : "column", justifyContent: "center", alignItems: "center"}}>
        <h2 className="card-title" style={{color : "blue"}}>{name}</h2>
        <img src={image} />
        <p>type: {type}</p>
      </div>
    </div>
  );
}

export default Pokecard;
