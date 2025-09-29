import Alert from "./Alert";
import Card from "./Card";
import Animals from "./Animals";
import ShowPlanets from "./Planet";
import CustomerInformation from "./CustomerInformation";

function App() {
  return (
    <>
      {/* <Alert text="OMG! Something really bad has happened" /> */}
      <Card
        image="../../.learn/assets/Dylan.png?raw=true"
        cardTitle="Bob Dylan"
        cardDescription="Bob Dylan (born Robert Allen Zimmerman, May 24, 1941) is an American singer/songwriter, author, and artist who has been an influential figure in popular music and culture for more than five decades."
        button={{
          url: "https://en.wikipedia.org/wiki/Bob_Dylan",
          label: "Go to wikipedia",
        }}
      />
      {/* <Animals />
      <ShowPlanets
        planets={["Mars", "Venus", "Jupiter", "Earth", "Saturn", "Neptune"]}
      />

      <CustomerInformation customer={{first_name :  "Bob", last_name : "Dylan"}}/> */}
    </>
  );
}

export default App;
