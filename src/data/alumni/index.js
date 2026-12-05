import ritaj from "./ritaj-sharma.json";
import lucky from "./lucky-thandel.json";
import kshitij from "./kshitij-tewatia.json";
import jiyanshu from "./jiyanshu-sharma.json";

import ritajPhoto from "@/img/alumni_/ritaj_.png";
import luckyPhoto from "@/img/alumni_/lucky_.png";
import kshitijPhoto from "@/img/alumni_/kshitij_.png";
import jiyanshuPhoto from "@/img/alumni_/jiyanshu_.png";

const photos = {
  "ritaj-sharma": ritajPhoto,
  "lucky-thandel": luckyPhoto,
  "kshitij-tewatia": kshitijPhoto,
  "jiyanshu-sharma": jiyanshuPhoto,
};

export const alumniList = [ritaj, lucky, kshitij, jiyanshu].map((a) => ({
  ...a,
  photo: photos[a.slug],
}));

export const getAlumniBySlug = (slug) =>
  alumniList.find((a) => a.slug === slug) ?? null;