export type HardwareGalleryItem = {
  src: string;
  caption: string;
};

export const hardware = {
  items: ["ESP32", "Sensors", "Breadboard experiments", "Basic IoT concepts"],
  gallery: [
    {
      src: "/images/robotics/breadboard-experiment.png",
      caption: "Breadboard experiment",
    },
  ],
};
