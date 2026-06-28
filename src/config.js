/**
 * MAIN CONTENT FILE
 * Edit this file to change names, dates, venue, scenes, links and asset paths.
 * Put your own images in /public/assets/images and audio in /public/assets/audio.
 */
export const inviteConfig = {
  couple: {
    partner1: "Alya",
    partner2: "Raka",
    monogram: "A + R",
    tagline: "A tiny pixel story about our biggest adventure"
  },
  wedding: {
    dateISO: "2027-02-14T09:00:00+07:00",
    dateLabel: "Sunday, 14 February 2027",
    timeLabel: "09:00 WIB — finished",
    venue: "The Garden Hall",
    address: "Jakarta, Indonesia",
    mapsUrl: "https://maps.google.com/",
    rsvpUrl: "https://wa.me/",
    livestreamUrl: ""
  },
  appearance: {
    accent: "#ffd166",
    accent2: "#f88f9d",
    ink: "#17122b",
    paper: "#fff4d8",
    musicAutoplay: false
  },
  audio: {
    music: "/assets/audio/music.mp3"
  },
  scenes: [
    {
      id: "opening",
      eyebrow: "SAVE THE DATE",
      title: "Alya & Raka",
      subtitle: "Press start to join our wedding quest",
      theme: "sunset",
      duration: 7000,
      image: "/assets/images/opening-scene.svg",
      character1: "/assets/images/partner-1.svg",
      character2: "/assets/images/partner-2.svg"
    },
    {
      id: "story",
      eyebrow: "CHAPTER 01",
      title: "Our Story",
      subtitle: "Two players, one team, countless adventures.",
      theme: "meadow",
      duration: 7000,
      image: "/assets/images/story-scene.svg",
      character1: "/assets/images/partner-1.svg",
      character2: "/assets/images/partner-2.svg"
    },
    {
      id: "ceremony",
      eyebrow: "MAIN QUEST",
      title: "Wedding Ceremony",
      subtitle: "Sunday, 14 February 2027 · 09:00 WIB",
      theme: "garden",
      duration: 8000,
      image: "/assets/images/ceremony-scene.svg",
      character1: "/assets/images/partner-1.svg",
      character2: "/assets/images/partner-2.svg"
    },
    {
      id: "location",
      eyebrow: "DESTINATION",
      title: "The Garden Hall",
      subtitle: "Jakarta, Indonesia",
      theme: "night",
      duration: 8000,
      image: "/assets/images/location-scene.svg",
      character1: "/assets/images/partner-1.svg",
      character2: "/assets/images/partner-2.svg"
    }
  ]
};
