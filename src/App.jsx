import { ScrollTrigger } from "gsap/all";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  return (
    <div className="flex-center h-screen">
      <h1 className="text-3xl text-indigo-300">Welcome to Gsap Site</h1>
    </div>
  );
};

export default App;
