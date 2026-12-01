
"use client";

import { useState } from "react";

const photos = [
  {
    src: "/photos/photo1.jpg",
    title: "Our Birthday Girl",
    caption:
      "A little appreciation post for you, Janel. Always remember how special and amazing you are. Never lose that beautiful smile!",
  },
  {
    src: "/photos/photo2.jpg",
    title: "Just Being You",
    caption:
      "A reminder that you don't have to do anything special to be appreciated. Just being yourself is already enough.",
  },
  {
    src: "/photos/photo3.jpg",
    title: "One of a Kind",
    caption:
      "Behind that intimidating face is one of the kindest hearts. HAHAHA. So glad I got to know the real you!",
  },
  {
    src: "/photos/photo4.jpg",
    title: "The Three of Us",
    caption:
      "Three girls, different personalities, and so many memories. I'm thankful that we get to share these moments together.",
  },
  {
    src: "/photos/photo5.jpg",
    title: "Our Little Circle",
    caption:
      "From random conversations to unforgettable memories. I'm grateful for this group and all the moments we've shared.",
  },
  {
    src: "/photos/photo6.jpg",
    title: "More Memories Ahead",
    caption:
      "This is just one part of our story. Hoping for more bonding, laughter, random trips, and memories with all of you!",
  },
];

const reasons = [
  "You have such a kind and genuine heart.",
  "You're someone we can always count on.",
  "You never hesitate to help when someone needs you.",
  "You're always game for our random trips and plans.",
  "You make ordinary days more memorable.",
  "You're one of the unexpected blessings of first year.",
];

export default function BirthdayPage() {
  const [started, setStarted] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [wishMade, setWishMade] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [revealed, setRevealed] = useState<number[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const [celebrated, setCelebrated] = useState(false);

  const startSurprise = () => {
    setStarted(true);
  };

  const toggleReason = (index: number) => {
    setRevealed((old) =>
      old.includes(index)
        ? old.filter((item) => item !== index)
        : [...old, index]
    );
  };

  const celebrate = () => {
    setCelebrated(true);
    setTimeout(() => setCelebrated(false), 5000);
  };

  const renderStepNavigation = (step: number) => (
    <nav className="step-navigation" aria-label="Birthday surprise navigation">
      <button
        className="step-button step-button-secondary"
        onClick={() => setActiveStep((current) => Math.max(0, current - 1))}
        disabled={step === 0}
      >
        ← Back
      </button>
      <span className="step-counter">Step {step + 1} of 7</span>
      <button
        className="step-button"
        onClick={() =>
          setActiveStep((current) => (current === 6 ? 0 : current + 1))
        }
      >
        {step === 6 ? "Replay ↺" : "Next →"}
      </button>
    </nav>
  );

  return (
    <main>
      <div className="floating-decorations" aria-hidden="true">
        <span>✦</span>
        <span>♡</span>
        <span>✧</span>
        <span>☁</span>
        <span>✦</span>
        <span>♡</span>
      </div>

      {!started && (
        <section className="welcome-screen">
          <div className="welcome-card">
            <div className="cloud">☁</div>

            <p className="small-heading">
              A SPECIAL SURPRISE FOR YOU
            </p>

            <h1>Hey, Janel!</h1>

            <p className="welcome-description">
              A little something made just for you.
              Filled with memories, appreciation,
              and lots of love from your friend.
            </p>

            <div className="welcome-stars">
              ✦ ✧ ♡ ✧ ✦
            </div>

            <button
              className="primary-button"
              onClick={startSurprise}
            >
              Open Your Surprise →
            </button>

            <p className="tiny-note">
              Made especially for you, nel ♡
            </p>
          </div>
        </section>
      )}

      {started && (
        <>
          <section
            className="section music-section story-step"
            id="music"
            hidden={activeStep !== 0}
          >
            <p className="small-heading">A LITTLE MUSIC FOR YOU</p>

            <h2>A Song for Your Special Day ♡</h2>

            <p className="section-description">
              Palagi, just for you. The song will try to start when you open
              your surprise.
            </p>

            <div className="youtube-player">
              <iframe
                src="https://www.youtube.com/embed/v82VtUUGFqk?si=gLteTfOnYTiLDj_h&autoplay=1&playsinline=1"
                title="Palagi by TJ Monterde"
                allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            {renderStepNavigation(0)}
          </section>

          <header
            className="hero story-step"
            id="home"
            hidden={activeStep !== 1}
          >
            <p className="small-heading">
              TODAY IS ALL ABOUT YOU
            </p>

            <h1>Happy Birthday, Janel!</h1>

            <h2>
              To one of the most unexpected blessings of first year ♡
            </h2>

            <p>
              Who would&apos;ve thought that we would become
              friends like this? From an unexpected start
              to countless memories, I&apos;m really glad
              our paths crossed.
            </p>

            {renderStepNavigation(1)}

            <div className="hero-decoration">
              ☁ ✦ ☁
            </div>
          </header>

          <section
            className="section cake-section story-step"
            id="cake"
            hidden={activeStep !== 2}
          >
            <p className="small-heading">MAKE A WISH</p>

            <h2>It&apos;s Your Special Day!</h2>

            <div className="cake">🎂</div>

            <p className="section-description">
              Before anything else, make a wish!
              You deserve all the happiness in the world.
            </p>

            <button
              className="primary-button"
              onClick={() => setWishMade(true)}
              disabled={wishMade}
            >
              {wishMade ? "Wish Sent! ✨" : "I Made a Wish!"}
            </button>

            {wishMade && (
              <p className="success-message">
                I hope all your wishes come true, nel! ♡
              </p>
            )}
            {renderStepNavigation(2)}
          </section>

          <section
            className="section gallery-section story-step"
            id="memories"
            hidden={activeStep !== 3}
          >
            <p className="small-heading">
              LITTLE PIECES OF HAPPINESS
            </p>

            <h2>Our Little Memories</h2>

            <p className="section-description">
              Different pictures, different moments,
              but all worth remembering.
              Click each picture to see its little story.
            </p>

            <div className="photo-grid">
              {photos.map((photo, index) => (
                <button
                  className="photo-card"
                  key={photo.src}
                  onClick={() => setSelectedPhoto(index)}
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                  />

                  <strong>{photo.title}</strong>

                  <span>Click to read the story ♡</span>
                </button>
              ))}
            </div>
            {renderStepNavigation(3)}
          </section>

          <section
            className="section letter-section story-step"
            id="letter"
            hidden={activeStep !== 4}
          >
            <p className="small-heading">
              A MESSAGE FROM ME TO YOU
            </p>

            <h2>A Little Letter for You</h2>

            <p className="section-description">
              There are things that are better said
              than left unspoken.
            </p>

            <div
              className={`envelope ${letterOpen ? "opened" : ""}`}
              onClick={() => setLetterOpen(!letterOpen)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  setLetterOpen(!letterOpen);
                }
              }}
            >
              <div className="envelope-heart">♡</div>

              <p>
                {letterOpen
                  ? "Your letter is open!"
                  : "A letter specially for nel"}
              </p>

              <span>
                {letterOpen ? "Click to close" : "Click to open"}
              </span>
            </div>

            {letterOpen && (
              <article className="letter-content">
                <h3>Dear nel,</h3>

                <p>
                  Happy birthday, nel! Honestly, I don&apos;t
                  even know where to start because there&apos;s
                  so much I want to say.
                </p>

                <p>
                  Thank you for being my friend since first
                  year until now. I never expected that
                  we would become this close. Everything
                  was so unexpected, and I guess we just
                  suddenly clicked. Who would&apos;ve thought
                  that a random start would turn into
                  a friendship like this?
                </p>

                <p>
                  Thank you for everything, nel. I appreciate
                  all the things you do for me, even the
                  little things that you probably don&apos;t
                  notice. Thank you for always being there,
                  for helping me, for going along with my
                  random trips, and for never making me feel
                  like I&apos;m a burden. No complaints, just
                  helping each other and making things
                  easier along the way. I really appreciate
                  that more than you know.
                </p>

                <p>
                  Stay the same, okay? Keep being the kind
                  and genuine person that you are. At first,
                  you might look intimidating because of
                  your face HAHAHA, but people who really
                  know you would understand how pure your
                  heart is. You&apos;re actually one of the
                  kindest and most dependable people I
                  know. You&apos;re someone we can count on,
                  someone who&apos;s always game for anything,
                  and someone who makes ordinary moments
                  more fun.
                </p>

                <p>
                  I&apos;m really thankful that our paths crossed.
                  I may not say it all the time, but I&apos;m
                  genuinely happy and grateful to have you
                  as my friend. I hope you never change
                  that good heart of yours.
                </p>

                <p>
                  I hope we get to make more memories,
                  share more laughs, go through more random
                  trips, and experience more things together.
                  Sana tumagal pa friendship natin, hindi
                  lang tayong dalawa but also our whole group.
                  I hope that even after all the changes
                  and challenges, we&apos;ll still have each other.
                </p>

                <p>
                  Always remember that you&apos;re appreciated,
                  loved, and valued. You deserve all the
                  happiness, blessings, and good things
                  life has to offer.
                </p>

                <p>
                  Once again, HAPPY BIRTHDAY, NEL!
                  Thank you for being you, nel.
                  Love you and our friendship so much! ♡
                </p>

                <p className="letter-signature">
                  With lots of appreciation,
                  <br />
                  Your friend always ♡
                </p>
              </article>
            )}
            {renderStepNavigation(4)}
          </section>

          <section
            className="section reasons-section story-step"
            id="reasons"
            hidden={activeStep !== 5}
          >
            <p className="small-heading">
              JUST A FEW REMINDERS
            </p>

            <h2>Why You&apos;re One of a Kind</h2>

            <p className="section-description">
              Because sometimes, we need little reminders
              of how much we&apos;re appreciated.
              Tap each card!
            </p>

            <div className="reason-grid">
              {reasons.map((reason, index) => (
                <button
                  className={`reason-card ${
                    revealed.includes(index) ? "revealed" : ""
                  }`}
                  key={index}
                  onClick={() => toggleReason(index)}
                >
                  {revealed.includes(index) ? (
                    <span>{reason}</span>
                  ) : (
                    <>
                      <span className="reason-number">
                        0{index + 1}
                      </span>
                      <span>Tap to reveal ♡</span>
                    </>
                  )}
                </button>
              ))}
            </div>
            {renderStepNavigation(5)}
          </section>

          <section
            className="final-section story-step"
            id="final"
            hidden={activeStep !== 6}
          >
            <div className="final-stars">
              ✦ ✧ ✦ ♡ ✧ ✦
            </div>

            <p className="small-heading">
              ONE LAST THING...
            </p>

            <h2>Happy Birthday, Janel!</h2>

            <p>
              Thank you for being part of my first-year
              story and for staying until now.
              I hope we still have a lot of years,
              memories, and random adventures ahead of us.
            </p>

            <p className="final-highlight">
              Some friendships are unexpected,
              but they become some of the best things
              that happen to us. I&apos;m glad I found
              that friendship in you. ♡
            </p>

            <button
              className="primary-button"
              onClick={celebrate}
            >
              One More Surprise! ✨
            </button>

            {celebrated && (
              <div className="confetti-message">
                🎉 HAPPY BIRTHDAY, JANEL! 🎉

                <div>
                  You&apos;re appreciated more than you know! ♡
                </div>
              </div>
            )}
            <p className="story-footer">
              A little website, a lot of memories, and a friendship worth
              keeping. ♡
            </p>
            {renderStepNavigation(6)}
          </section>
        </>
      )}

      {selectedPhoto !== null && (
        <div
          className="photo-modal"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            className="close-modal"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Close photo"
          >
            ×
          </button>

          <div
            className="photo-modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={photos[selectedPhoto].src}
              alt={photos[selectedPhoto].title}
            />

            <h3>{photos[selectedPhoto].title}</h3>

            <p>{photos[selectedPhoto].caption}</p>
          </div>
        </div>
      )}
    </main>
  );
}
