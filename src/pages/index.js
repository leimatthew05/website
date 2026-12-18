// Step 1: Import React
import * as React from "react";
import Gallery from "../components/gallery";
import Layout from "../components/layout";
import YoutubeEmbed from "../components/youtubeembed";
import Contacts from "../components/contacts";
import { Link } from "gatsby";

// Step 2: Define your component
const speakerDecks = [
  {
    src: "https://speakerdeck.com/player/f44ad33319a447e99447d99d555d8307",
    image: "index/Pretend.png",
  },
  {
    src: "https://speakerdeck.com/player/090681a01ad54b37bb21dad7e2427f37",
    image: "index/Butterflies.png",
  },
  {
    src: "https://speakerdeck.com/player/622d96bf57fa4aab8d8c85601ef39ef2",
    image: "index/Swimmers.png",
  },
];

const desktopStyle = {
  border: "0px",
  background: "padding-box padding-box rgba(0, 0, 0, 0)",
  margin: "0 20% auto",
  padding: "0px",
  borderradius: "6px",
  boxshadow: "rgba(0, 0, 0, 0.2) 0px 5px 40px",
  width: "60%",
  height: "600px",
  aspectratio: "560 / 314;",
};

const mobileStyle = {
  border: "0px",
  background: "padding-box padding-box rgba(0, 0, 0, 0)",
  margin: "0",
  padding: "0px",
  borderradius: "6px",
  boxshadow: "rgba(0, 0, 0, 0.2) 0px 5px 40px",
  width: "100%",
  height: "300px",
  aspectratio: "560 / 314;",
};

const Page = () => {
  return (
    <main>
      <Layout pageTitle="STORY">
        <div style={{textAlign: "center", paddingBottom: "40px"}}>
            <Link
              className="link"
              to={
                "/lifedrawing"
              }
              target="_blank"
            >
              <p>Check out my LIFE DRAWINGS!</p>
            </Link>
        </div>
        <div className="desktop-only">
          {speakerDecks.map((deck) => (
            <div className="speakerdeck-block" key={deck.src}>
              <iframe
                className="speakerdeck-iframe"
                frameBorder="0"
                src={deck.src}
                title={deck.title}
                allowFullScreen={true}
                style={{ ...desktopStyle, width: "100%", margin: "0" }}
                data-ratio="1.78343949044586"
              />
              <img
                className="speakerdeck-image"
                src={`/images/${deck.image}`}
                alt=""
                onError={(event) => {
                  event.currentTarget.style.visibility = "hidden";
                }}
              />
            </div>
          ))}
        </div>
        <div className="mobile-only">
          {speakerDecks.map((deck) => (
            <div className="speakerdeck-block" key={deck.src}>
              <iframe
                className="speakerdeck-iframe"
                frameBorder="0"
                src={deck.src}
                title={deck.title}
                allowFullScreen={true}
                style={mobileStyle}
                data-ratio="1.78343949044586"
              />
              <img
                className="speakerdeck-image"
                src={`/images/${deck.image}`}
                alt=""
                onError={(event) => {
                  event.currentTarget.style.visibility = "hidden";
                }}
              />
            </div>
          ))}
        </div>
        <Contacts />
      </Layout>
    </main>
  );
};

// You'll learn about this in the next task, just copy it for now
export const Head = () => <title>Matthew Lei</title>;

// Step 3: Export your component
export default Page;
