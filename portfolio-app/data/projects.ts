export type MediaProject = {
  id: string;
  title: string;
  client?: string;
  role?: string;
  videoId: string;
};

export type VideoCategory = {
  id: string;
  title: string;
  hideDetails?: boolean;
  projects: MediaProject[];
};

export const VIDEO_CATEGORIES: VideoCategory[] = [
  {
    id: "music-videos",
    title: "Music Videos",
    projects: [
      {
        id: "mv-perfect-love",
        title: "The Perfect Love Of Jesus",
        client: "For Thingsabove",
        role: "My role: everything",
        videoId: "IkIwskFwQWs",
      },
      {
        id: "mv-nothing-else-closer",
        title: "Nothing Else x Closer",
        client: "For Thingsabove",
        role: "My role: everything",
        videoId: "0XxY37BWDvA",
      },
      {
        id: "mv-you-saved-me",
        title: "You saved me x I Could Sing Of Your Love",
        client: "For Thingsabove",
        role: "My role: everything",
        videoId: "9nzESrhPwdY",
      },
    ],
  },
  {
    id: "event-videos",
    title: "Event Videos",
    projects: [
      {
        id: "event-8pytsz-2-q",
        title: "Event Video 1",
        videoId: "_8pyTSZ_2_Q",
      },
      {
        id: "event-cev4ki7se7o",
        title: "Event Video 2",
        videoId: "ceV4KI7Se7o",
      },
    ],
  },
  {
    id: "my-works",
    title: "My Works",
    hideDetails: true,
    projects: [
      {
        id: "work-picnic",
        title: "Picnic | 2026",
        videoId: "58kO2rxWn8s",
      },
      {
        id: "work-dream-montage",
        title: "Dream montage | 2026",
        videoId: "BFacMVaSERQ",
      },
      {
        id: "work-christmas",
        title: "Christmas | 2025",
        videoId: "44NLpdTTLpE",
      },
      {
        id: "work-nature-poem",
        title: "Nature poem | 2026",
        videoId: "KAPcVxfWHwc",
      },
      {
        id: "work-old-market-vibe",
        title: "Old market vibe | 2024",
        videoId: "mzDt7qhJeW4",
      },
      {
        id: "work-forest-girl",
        title: "Forest girl | 2024",
        videoId: "B_B3HwYGxZY",
      },
      {
        id: "work-gymbros",
        title: "Gymbros | 2026",
        videoId: "wh6w3nl1Vik",
      },
      {
        id: "video-zgyr0kgkgms",
        title: "Lời chứng của Boaz | Hành trình tìm thấy hy vọng trong Chúa",
        client: "New Song Church",
        videoId: "ZGYr0KgkgMs",
      },
      {
        id: "video-mzihl9hptb8",
        title: "Lời chứng của Boaz | Official Trailer",
        client: "New Song Church",
        videoId: "mzIhL9hPtb8",
      },
    ],
  },
];

// TODO: Replace placeholder entries with final music/mixing project links.
export const MUSIC_PROJECTS: MediaProject[] = [
  {
    id: "music-you-saved-me",
    title: "You saved me x I Could Sing Of Your Love",
    client: "For Thingsabove",
    role: "My role: everything",
    videoId: "9nzESrhPwdY",
  },
  {
    id: "music-nothing-else-closer",
    title: "Nothing Else x Closer",
    client: "For Thingsabove",
    role: "My role: everything",
    videoId: "0XxY37BWDvA",
  },
  {
    id: "music-perfect-love",
    title: "The Perfect Love Of Jesus",
    client: "For Thingsabove",
    role: "My role: everything",
    videoId: "IkIwskFwQWs",
  },
];
