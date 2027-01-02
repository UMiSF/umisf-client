import React, { useEffect, useState } from "react";
import Header from "./Header/Header";
import MeetTeam from "./MeetTeam/MeetTeam";
import Footer from "./Footer/footer";
import Sponsers from "./Sponsers/Sponsers";
import Why from "./why/why";
import Gallery from "./Gallery/gallery";
import Rally from "./Rally/Rally";
import Events from "./Events/Events";
import Voices from "./Voices/Voices";
import JoinUs from "./JoinUs/JoinUs";
import Flyer from "./Flyer/flyer";
import teamPhoto from "../../assests/images/team-image-new-2027.jpg";

const HomePage = () => {
  const [starttingDate] = useState("2026-02-26T08:00:00.000");
  const [finishingDate] = useState("2026-03-02T23:59:59.000");

  const [showContent, setShowContent] = useState(false);

  const [venue] = useState(["MBA Badminton Courts, Colombo"]);
  const [registrationsDeadlines] = useState(["2026-02-14", "2026-02-19"]);
  const [gallery] = useState(["20.jpg", "21.jpg", "26.jpg", "22.jpg", "23.jpg", "25.jpg", "24.jpg", "28.jpg"]);
  const [sponsers] = useState([]);

  useEffect(() => {
    let currentDate = new Date();
    if (currentDate < new Date(finishingDate)) {
      setShowContent(true);
    }
  }, [finishingDate]);

  return (
    <div>
      <Header />
      {/* {isCounterStarted && <CountDownTimer remainingTime={remainingTime} />} */}
      {showContent && (
        <Flyer
          starttingDate={starttingDate.slice(0, 10).split("-")}
          venue={venue}
          registrationsDeadlines={registrationsDeadlines}
        />
      )}
      <Sponsers sponsers={sponsers} />
      <Why />
      <Rally />
      <Events />
      <MeetTeam teamPhoto={teamPhoto} />
      <Voices />
      <Gallery gallery={gallery} />
      <JoinUs />
      {/* {showContent && <CountDownTimer startingDate={starttingDate} />} */}
      <Footer />
    </div>
  );
};

export default HomePage;
