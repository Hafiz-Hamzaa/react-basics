import "./App.css";
import Button from "./Button";
import StudentCard from "./StudentCard";
function App() {
  return (
    <>
    <div className="d-flex justify-content-center gap-3">
      <Button text="Login" />
      <Button text="Signup" />
      <Button text="Success" />
      </div>
      <div className="d-flex gap-3 mt-4">
        <StudentCard
          title="Card One"
          desc="This is my first card"
          btnText="Login"
          img="https://images.unsplash.com/photo-1757416654883-c73c67b3382b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8"
        />
        <StudentCard
          title="Card Two"
          desc="This is my second card"
          btnText="Signup"
          img="https://images.unsplash.com/photo-1756982477661-107a1c72c8fd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzMnx8fGVufDB8fHx8fA%3D%3D"
        />
        <StudentCard
          title="Card Three"
          desc="This is my third card"
          btnText="Account"
          img="https://media.istockphoto.com/id/2164207000/photo/summer-bouquet-beautiful-multi-colored-fresh-flower-arrangement-birthday-bouquet-made-of.webp?a=1&b=1&s=612x612&w=0&k=20&c=72vI_Tu0QA2qRkxrij2B4DB4jtlkTAJvTSWj7xc6PL0="
        />
          <StudentCard
          title="Card Four"
          desc="This is my fourth card"
          btnText="Join Us"
          img="https://media.istockphoto.com/id/2196965145/photo/woman-watching-the-sunset-over-red-valley-cappadocia-turkiye.webp?a=1&b=1&s=612x612&w=0&k=20&c=GKRRzLRO8-FIdYYy-Lq8FoaoJnBIEx2Aoxl242Ep1GA="
        />
        
      </div>
    </>
  );
}
export default App;
