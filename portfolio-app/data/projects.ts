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
  projects: MediaProject[];
};

// TODO: Confirm titles, roles, and category splits once more video links are ready.
export const VIDEO_CATEGORIES: VideoCategory[] = [
  {
    id: "selected-videos",
    title: "Selected Videos",
    projects: [
      {
        id: "video-zgyr0kgkgms",
        title: "Featured Video",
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
