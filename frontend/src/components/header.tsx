import MenuBar from "./menuBar";
import Navbar from "./navbar";

export default function MainHeader() {
  return (
    <header className="w-full bg-[#131921] text-white font-Ember absolute top-0 left-0 right-0 z-50">
      {/* Top Navigation */}
      <Navbar/>
      {/* Menu Bar */}
      <MenuBar />
    </header>
  );
}
