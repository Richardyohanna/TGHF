import video21 from "../assets/optimized/videos/21.mp4";
import video37 from "../assets/optimized/videos/37.mp4";
import veraVideo from "../assets/optimized/videos/vera-idoko.mp4";
import founderRecentEventVideo from "../assets/optimized/videos/founder-recent-event.mp4";
import mrJoshuaRacoVideo from "../assets/optimized/videos/mr-joshua-raco.mp4";
import mrJoshuaThanksgivingVideo from "../assets/optimized/videos/mr-joshua-thanksgiving.mp4";
import veraVideoPoster from "../assets/optimized/images/tghf/images/vera-video-poster.webp";
import testimonyVideo from "../assets/optimized/videos/testimony.mp4";
import storyVideoPoster from "../assets/optimized/images/tghf/images/story-video-poster.webp";
import communityVideoPoster from "../assets/optimized/images/tghf/images/community-video-poster.webp";
import testimonyVideoPoster from "../assets/optimized/images/tghf/images/testimony-video-poster.webp";
import founderRecentEventPoster from "../assets/optimized/images/tghf/images/founder-recent-event-poster.webp";
import mrJoshuaRacoPoster from "../assets/optimized/images/tghf/images/mr-joshua-raco-poster.webp";
import mrJoshuaThanksgivingPoster from "../assets/optimized/images/tghf/images/mr-joshua-thanksgiving-poster.webp";
import photo5 from "../assets/optimized/images/5.webp";
import photo5Small from "../assets/optimized/images/5-480.webp";
import photo5Medium from "../assets/optimized/images/5-960.webp";
import photo13 from "../assets/optimized/images/13.webp";
import photo13Small from "../assets/optimized/images/13-480.webp";
import photo13Medium from "../assets/optimized/images/13-960.webp";
import photo14 from "../assets/optimized/images/14.webp";
import photo14Small from "../assets/optimized/images/14-480.webp";
import photo14Medium from "../assets/optimized/images/14-960.webp";
import photo16 from "../assets/optimized/images/16.webp";
import photo16Small from "../assets/optimized/images/16-480.webp";
import photo16Medium from "../assets/optimized/images/16-960.webp";
import photo19 from "../assets/optimized/images/19.webp";
import photo19Small from "../assets/optimized/images/19-480.webp";
import photo19Medium from "../assets/optimized/images/19-960.webp";
import { getTghfVideoUrl } from "../utils/mediaStorage";

export interface TGHFVideo {
  id: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  thumbnail: string;
  videoUrl: string;
  fallbackVideoUrl: string;
  thumbnailWidth: number;
  thumbnailHeight: number;
  videoWidth: number;
  videoHeight: number;
}

export interface TGHFPhoto {
  id: string;
  image: string;
  title: string;
  category: string;
  alt: string;
  srcSet: string;
  width: number;
  height: number;
}

export const tghfVideos: TGHFVideo[] = [
  
    {
    id: "founder-recent-event",
    title: "The Founder at a Recent TGHF Event",
    description: "The TGHF Founder shares reflections on a recent event organised by the foundation.",
    category: "Foundation Events",
    publishedAt: "2026-12-26",
    thumbnail: founderRecentEventPoster,
    videoUrl: founderRecentEventVideo,
    fallbackVideoUrl: founderRecentEventVideo,
    thumbnailWidth: 576,
    thumbnailHeight: 1024,
    videoWidth: 576,
    videoHeight: 1024,
  },
  {
    id: "mr-joshua-thanksgiving",
    title: "Mr Joshua's Thanksgiving Message",
    description: "Mr Joshua shares a message of gratitude with the TGHF community.",
    category: "Foundation Messages",
    publishedAt: "2026-12-26",
    thumbnail: mrJoshuaThanksgivingPoster,
    videoUrl: mrJoshuaThanksgivingVideo,
    fallbackVideoUrl: mrJoshuaThanksgivingVideo,
    thumbnailWidth: 360,
    thumbnailHeight: 640,
    videoWidth: 360,
    videoHeight: 640,
  },

  {
    id: "mr-joshua-raco",
    title: "Mr Joshua on the RACO Partnership",
    description: "Mr Joshua speaks about RACO and its partnership with The George Hopenest Foundation.",
    category: "Partnerships",
    publishedAt: "2026-12-24",
    thumbnail: mrJoshuaRacoPoster,
    videoUrl: mrJoshuaRacoVideo,
    fallbackVideoUrl: mrJoshuaRacoVideo,
    thumbnailWidth: 360,
    thumbnailHeight: 640,
    videoWidth: 360,
    videoHeight: 640,
  },
  {
    id: "foundation-message",
    title: "A Message from the Founder.",
    description: "A personal message from the founder of The George Hopenest Foundation.",
    category: "Our Story",
    publishedAt: "2026-11-30",
    thumbnail: storyVideoPoster,
    videoUrl: getTghfVideoUrl("21.mp4", video21),
    fallbackVideoUrl: video21,
    thumbnailWidth: 464,
    thumbnailHeight: 832,
    videoWidth: 464,
    videoHeight: 832,
  },
  {
    id: "vera-message",
    title: "A Message from the Executive Director",
    description: "A personal message from Vera Idoko Martins, the Executive Director.",
    category: "Our Story",
    publishedAt: "2026-11-30",
    thumbnail: veraVideoPoster,
    videoUrl: getTghfVideoUrl("vera-idoko.mp4", veraVideo),
    fallbackVideoUrl: veraVideo,
    thumbnailWidth: 464,
    thumbnailHeight: 832,
    videoWidth: 576,
    videoHeight: 1024,
  },
  {
    id: "community-visit",
    title: "A Visit with Children",
    description: "A brief video from a visit with children in a classroom setting.",
    category: "Community Support",
    publishedAt: "2026-11-30",
    thumbnail: communityVideoPoster,
    videoUrl: getTghfVideoUrl("37.mp4", video37),
    fallbackVideoUrl: video37,
    thumbnailWidth: 464,
    thumbnailHeight: 832,
    videoWidth: 464,
    videoHeight: 832,
  },
  {
    id: "girl-testimony",
    title: "A Girl's Testimony",
    description: "A girl shares a personal message about support for children's education.",
    category: "Testimonies",
    publishedAt: "2026-11-30",
    thumbnail: testimonyVideoPoster,
    videoUrl: getTghfVideoUrl("testimony.mp4", testimonyVideo),
    fallbackVideoUrl: testimonyVideo,
    thumbnailWidth: 352,
    thumbnailHeight: 624,
    videoWidth: 352,
    videoHeight: 624,
  },
].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export const tghfPhotos: TGHFPhoto[] = [
  {
    id: "school-community",
    image: photo5,
    srcSet: `${photo5Small} 480w, ${photo5Medium} 960w, ${photo5} 1600w`,
    width: 1600,
    height: 1200,
    title: "A community visit at school",
    category: "Community Support",
    alt: "School children gathered with community visitors outside their school.",
  },
  {
    id: "community-food-support",
    image: photo13,
    srcSet: `${photo13Small} 480w, ${photo13Medium} 960w, ${photo13} 1600w`,
    width: 1600,
    height: 900,
    title: "Community food support",
    category: "Community Support",
    alt: "Community members gathered with donated food supplies.",
  },
  {
    id: "community-fundraising",
    image: photo14,
    srcSet: `${photo14Small} 480w, ${photo14Medium} 960w, ${photo14} 1600w`,
    width: 1600,
    height: 1200,
    title: "A community fundraising moment",
    category: "Community Support",
    alt: "A group of young people holding fundraising cheques.",
  },
  {
    id: "children-community-visit",
    image: photo16,
    srcSet: `${photo16Small} 480w, ${photo16Medium} 960w, ${photo16} 1200w`,
    width: 1200,
    height: 1600,
    title: "Connecting with children",
    category: "Education and Child Support",
    alt: "Foundation representatives and children together outdoors.",
  },
  {
    id: "team-outreach",
    image: photo19,
    srcSet: `${photo19Small} 480w, ${photo19Medium} 960w, ${photo19} 1200w`,
    width: 1200,
    height: 1600,
    title: "The TGHF team in the community",
    category: "Community Outreach",
    alt: "Members of the TGHF team gathered during an outdoor visit.",
  },

];
