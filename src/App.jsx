
import React, { useState, useEffect } from "react";

// INTRO PAGES
import IntroPage1 from "./pages/IntroPage1/IntroPage1";
import IntroPage2 from "./pages/IntroPage2/IntroPage2";
import IntroPage3 from "./pages/IntroPage3/IntroPage3";
import IntroPage4 from "./pages/IntroPage4/IntroPage4";
import IntroPage5 from "./pages/IntroPage5/IntroPage5";
import IntroPage6 from "./pages/IntroPage6/IntroPage6";
import IntroPage7 from "./pages/IntroPage7/IntroPage7";

// HYPE VIDEO PAGE
import Hype from "./pages/Hype/Hype";

// JATHAKAM INTRO PAGE
import JathakamIntro from "./pages/JathakamIntro/JathakamIntro";

// MAIN PAGES
import Welcome from "./pages/Welcome/Welcome";
import BirthdayPortal from "./pages/BirthdayPortal/BirthdayPortal";
import BirthdayCountdown from "./pages/BirthdayCountdown/BirthdayCountdown";
import BirthdayWelcome from "./pages/BirthdayWelcome/BirthdayWelcome";
import LittleThings from "./pages/LittleThings/LittleThings";
import FlowerGarden from "./pages/FlowerGarden/FlowerGarden";
import Step16 from "./pages/Step16/Step16";
import MemoryPuzzle from "./pages/MemoryPuzzle/MemoryPuzzle";
import FirstMemory from "./pages/FirstMemory/FirstMemory";
import HeartLetter from "./pages/HeartLetter/HeartLetter";
import BeautifulTimeline from "./pages/BeautifulTimeline/BeautifulTimeline";
import GiftThatWaits from "./pages/GiftThatWaits/GiftThatWaits";

// SPECIAL AND FINAL PAGES
import BirthdayWishStar from "./pages/BirthdayWishStar/BirthdayWishStar";
import FinalLoveNote from "./pages/FinalLoveNote/FinalLoveNote";

function App() {
  const [currentStep, setCurrentStep] = useState(0);

  const goToStep = (step) => {
    setCurrentStep(step);
  };

  // Scroll to top whenever the page changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [currentStep]);

  // Supports both onNext and onContinue callbacks
  const next = (step) => ({
    onNext: () => goToStep(step),
    onContinue: () => goToStep(step),
  });

  let page;

  switch (currentStep) {
    // STEP 1 - INTRO PAGE 1
    case 0:
      page = <IntroPage1 {...next(1)} />;
      break;

    // STEP 2 - BIRTHDAY PORTAL
    case 1:
      page = (
        <BirthdayPortal
          onUnlock={() => goToStep(2)}
          onNext={() => goToStep(2)}
          onBack={() => goToStep(0)}
        />
      );
      break;

    // STEP 3 - BIRTHDAY COUNTDOWN
    case 2:
      page = <BirthdayCountdown {...next(3)} />;
      break;

    // STEP 4 - HYPE VIDEO
    case 3:
      page = <Hype onNext={() => goToStep(4)} />;
      break;

    // STEP 5 - INTRO PAGE 2
    case 4:
      page = <IntroPage2 {...next(5)} />;
      break;

    // STEP 6 - WELCOME
    case 5:
      page = <Welcome {...next(6)} />;
      break;

    // STEP 7 - BIRTHDAY WELCOME
    case 6:
      page = <BirthdayWelcome {...next(7)} />;
      break;

    // STEP 8 - LITTLE THINGS
    case 7:
      page = <LittleThings {...next(8)} />;
      break;

    // STEP 9 - FLOWER GARDEN
    case 8:
      page = <FlowerGarden {...next(9)} />;
      break;

    // STEP 10 - JATHAKAM INTRO
    case 9:
      page = (
        <JathakamIntro
          onContinue={() => goToStep(10)}
          onBack={() => goToStep(8)}
        />
      );
      break;

    // STEP 11 - JATHAKAM
    case 10:
      page = <IntroPage3 {...next(11)} />;
      break;

    // STEP 12
    case 11:
      page = <Step16 {...next(12)} />;
      break;

    // STEP 13 - MEMORY PUZZLE
    case 12:
      page = <MemoryPuzzle onNext={() => goToStep(13)} />;
      break;

    // STEP 14 - FIRST MEMORY
    case 13:
      page = <FirstMemory {...next(14)} />;
      break;

    // STEP 15 - HEART LETTER
    case 14:
      page = <HeartLetter onNext={() => goToStep(15)} />;
      break;

    // STEP 16
    case 15:
      page = <Step16 {...next(16)} />;
      break;

    // STEP 17 - BEAUTIFUL TIMELINE
    case 16:
      page = <BeautifulTimeline {...next(17)} />;
      break;

    // STEP 18
    case 17:
      page = <Step16 {...next(18)} />;
      break;

    // STEP 19 - INTRO PAGE 6
    case 18:
      page = <IntroPage6 {...next(19)} />;
      break;

    // STEP 20 - INTRO PAGE 7
    case 19:
      page = <IntroPage7 {...next(20)} />;
      break;

    // STEP 21 - GIFT THAT WAITS
    case 20:
      page = <GiftThatWaits {...next(21)} />;
      break;

    // STEP 22 - INTRO PAGE 4
    case 21:
      page = <IntroPage4 {...next(22)} />;
      break;

    // STEP 23 - BIRTHDAY WISH STAR
    case 22:
      page = <BirthdayWishStar {...next(23)} />;
      break;

    // STEP 24 - INTRO PAGE 5
    case 23:
      page = <IntroPage5 onNext={() => goToStep(24)} />;
      break;

    // STEP 25 - FINAL LOVE NOTE
    case 24:
      page = <FinalLoveNote />;
      break;

    default:
      page = <IntroPage1 {...next(1)} />;
  }

  return (
    <main className="app-step-wrapper" key={currentStep}>
      {page}
    </main>
  );
}

export default App;
