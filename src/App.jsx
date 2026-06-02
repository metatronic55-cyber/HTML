import { useState } from "react";
import Navbar from "./components/Navbar";
import FundamentalsPage from "./pages/FundamentalsPage";
import AllTagsPage from "./pages/AllTagsPage";
import PlaygroundPage, { TAG_CODE_MAP } from "./pages/PlaygroundPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("fundamentals");
  const [playgroundCode, setPlaygroundCode] = useState(null);
  const [playgroundTag, setPlaygroundTag] = useState(null);

  const handleOpenPlayground = (tag) => {
    const code = TAG_CODE_MAP[tag] || `<!-- Demo for ${tag} -->\n${tag.replace(">", ">Content here</")}`;
    setPlaygroundCode(code);
    setPlaygroundTag(tag);
    setCurrentPage("playground");
  };

  return (
    <div className="min-h-screen bg-[#0f1923]">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {currentPage === "fundamentals" && <FundamentalsPage />}
      {currentPage === "tags" && <AllTagsPage onOpenPlayground={handleOpenPlayground} />}
      {currentPage === "playground" && (
        <PlaygroundPage
          key={playgroundTag}
          initialCode={playgroundCode}
          initialTag={playgroundTag}
        />
      )}
    </div>
  );
}
