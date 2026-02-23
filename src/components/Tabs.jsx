import { useState } from "react";

const Tabs = ({ story }) => {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div>
      <div className="tabs">
        <button onClick={() => setActiveTab("overview")}>Overview</button>
        <button onClick={() => setActiveTab("characters")}>Characters</button>
        <button onClick={() => setActiveTab("summary")}>Summary</button>
      </div>

      <div className="tab-content">
        {activeTab === "overview" && (
          <div>
            <h3>Overview</h3>
            <p>{story?.FullDescription}</p>
          </div>
        )}

        {activeTab === "characters" && (
          <div>
            <h3>Characters</h3>
            <ul>
              {story?.Characters?.map((char, index) => (
                <li key={index}>{char}</li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "summary" && (
          <div>
            <h3>Summary</h3>
            <p>{story?.Summary}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tabs;