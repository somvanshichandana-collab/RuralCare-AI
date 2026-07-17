import "./App.css";
import { useState } from "react";

function App() {

  const [symptoms, setSymptoms] = useState("");
  const [result, setResult] = useState("");
  const [language, setLanguage] = useState("English");
  const [history, setHistory] = useState([]);


  const speakSymptoms = () => {

    if (!window.webkitSpeechRecognition) {
      alert("Voice recognition not supported");
      return;
    }

    const recognition = new window.webkitSpeechRecognition();

    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      setSymptoms(event.results[0][0].transcript);
    };

    recognition.start();

  };


  const analyze = () => {

    if (symptoms === "") {

      setResult("Please enter symptoms");
      return;

    }


    let diagnosis = "";


    if (
      symptoms.toLowerCase().includes("fever") ||
      symptoms.includes("ताप")
    ) {

      if(language === "Marathi") {

        diagnosis =
        "🩺 संभाव्य समस्या: ताप\n\n" +
        "💊 सूचना:\n" +
        "- भरपूर पाणी प्या\n" +
        "- विश्रांती घ्या\n" +
        "- तापमान तपासा";

      }

      else if(language === "Hindi") {

        diagnosis =
        "🩺 संभावित समस्या: बुखार\n\n" +
        "💊 सुझाव:\n" +
        "- ज्यादा पानी पिएं\n" +
        "- आराम करें";

      }

      else {

        diagnosis =
        "🩺 Possible Condition: Fever\n\n" +
        "📊 Confidence: 85%\n\n" +
        "💊 Suggestions:\n" +
        "- Drink enough water\n" +
        "- Take proper rest\n" +
        "- Monitor temperature";

      }

    }


    else if(symptoms.toLowerCase().includes("cough")) {

      diagnosis =
      "🩺 Possible Condition: Cold/Cough\n\n" +
      "📊 Confidence: 80%\n\n" +
      "💊 Suggestions:\n" +
      "- Stay hydrated\n" +
      "- Take proper rest";

    }


    else {

      diagnosis =
      "🩺 General health issue detected.\n\n" +
      "Please consult a doctor.";

    }


    setResult(diagnosis);


    setHistory([
      ...history,
      symptoms
    ]);

  };



  return (

    <div className="container">


      <h1>🏥 RuralCare AI</h1>

      <p>AI Health Assistant for Rural Areas</p>



      <select
        value={language}
        onChange={(e)=>setLanguage(e.target.value)}
      >

        <option>English</option>
        <option>Marathi</option>
        <option>Hindi</option>

      </select>



      <textarea

        placeholder="Enter your symptoms (Example: Fever, Cough, Headache)"

        value={symptoms}

        onChange={(e)=>setSymptoms(e.target.value)}

      />



      <div className="button-group">

        <button className="voice" onClick={speakSymptoms}>
          🎤 Speak Symptoms
        </button>


        <button onClick={analyze}>
          Analyze
        </button>

      </div>




      <div className="result">

        <h2>Result</h2>

        <p>
          {result || "Your AI health analysis will appear here."}
        </p>

      </div>




      <div className="health-card">

        <h2>❤️ Patient Health Profile</h2>

        <p>👤 User: Rural Patient</p>

        <p>🌡️ Monitoring: Active</p>

        <p>🤖 AI Assistant: Ready</p>

      </div>




      <div className="emergency">

        <h2>🚨 Emergency Help</h2>

        <button>
          Call 108
        </button>

      </div>




      <div className="location">

        <h2>📍 Find Nearby Hospitals</h2>

        <button>
          Search Hospitals
        </button>

        <p>🏥 Primary Health Center - 2 km</p>
        <p>🏥 Rural Hospital - 5 km</p>
        <p>🏥 Emergency Care Center - 8 km</p>

      </div>




      <div className="hospital">

        <h2>🏥 Nearby Healthcare Support</h2>

        <p>📍 Rural Health Center - Available</p>

        <p>📞 Emergency Contact: 108</p>

        <p>👨‍⚕️ Consult nearest doctor for serious symptoms</p>

      </div>




      <div className="history">

        <h2>📋 Symptom History</h2>

        {
          history.length === 0
          ?
          <p>No history available</p>
          :
          history.map((item,index)=>(
            <p key={index}>
              {index+1}. {item} - Checked Today
            </p>
          ))
        }

      </div>




      <div className="tips">

        <h2>🌿 Health Tips</h2>

        <p>💧 Drink enough water daily</p>

        <p>🥗 Eat healthy food</p>

        <p>😴 Take proper rest</p>

        <p>🏃 Do regular exercise</p>

      </div>


    </div>

  );

}

export default App;