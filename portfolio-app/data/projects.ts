export type MediaProject = {
  id: string;
  title: string;
  client: string;
  role: string;
  videoId: string;
};

export type VideoCategory = {
  id: string;
  title: string;
  projects: MediaProject[];
};

// TODO: Replace placeholder entries with final links for each video category.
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
    id: "events",
    title: "Events",
    projects: [
      {
        id: "event-perfect-love",
        title: "The Perfect Love Of Jesus",
        client: "For Thingsabove",
        role: "My role: everything",
        videoId: "IkIwskFwQWs",
      },
      {
        id: "event-nothing-else-closer",
        title: "Nothing Else x Closer",
        client: "For Thingsabove",
        role: "My role: everything",
        videoId: "0XxY37BWDvA",
      },
      {
        id: "event-you-saved-me",
        title: "You saved me x I Could Sing Of Your Love",
        client: "For Thingsabove",
        role: "My role: everything",
        videoId: "9nzESrhPwdY",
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
