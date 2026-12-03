import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AiFillOpenAI } from "react-icons/ai";

function AuthPage({ openaiKey, setOpenaiKey }) {
  const [showApiModal, setShowApiModal] = useState(false);
  const navigate = useNavigate();

  const handleSaveApiKey = () => {
    sessionStorage.setItem("openai_api_key", openaiKey);
    setShowApiModal(false);
    navigate("/", { replace: true });
  };

  return (
    <div className="main-content">
      <video
				autoPlay
				loop
				muted
				playsInline
				className="video-background"
			>
				<source src="/mv.mp4" type="video/mp4" />
				Your browser does not support the video tag.
			</video>

      <div className="container text-center mt-5 text-white bg-black bg-opacity-75">
        <br />
        <h6>Connect your OpenAI API Key</h6>
        <br />

        <button
          className={`btn btn-lg mb-2 ${openaiKey ? "btn-outline-success" : "btn-outline-warning"}`}
          onClick={() => setShowApiModal(true)}
        >
          <AiFillOpenAI />
        </button>

        {showApiModal && (
          <div className="modal show fade d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content bg-black border border-white border-opacity-50 text-white">
                <div className="modal-header">
                  <AiFillOpenAI />
                  <button type="button" className="btn-close btn-close-white" onClick={() => setShowApiModal(false)}></button>
                </div>
                <div className="modal-body">
                  <input
                    type="password"
                    className="form-control"
                    placeholder="API Key"
                    value={openaiKey}
                    onChange={(e) => setOpenaiKey(e.target.value)}
                  />
                </div>
                <div className="modal-footer">
                  <button className="btn btn-secondary" onClick={() => setShowApiModal(false)}>Cancel</button>
                  <button className="btn btn-primary" onClick={handleSaveApiKey}>Save</button>
                </div>
              </div>
            </div>
          </div>
        )}

        <br />
      </div>
    </div>
  );
}

export default AuthPage;
