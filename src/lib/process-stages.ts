import type { Lang } from "@/lib/i18n";

/**
 * The four processing stages shown on /process. General descriptions of how
 * washed Arabica is handled by a smallholder cooperative, with no figures or
 * claims that are specific to this cooperative's own stations.
 */
export type StageId = "harvesting" | "wet-mill" | "dry-mill" | "sorting";

export type Stage = {
  id: StageId;
  title: string;
  summary: string;
  steps: { name: string; text: string }[];
  why: string;
};

const en: Stage[] = [
  {
    id: "harvesting",
    title: "Harvesting",
    summary:
      "Coffee cherries on one tree do not ripen all at once, so pickers go back to the same trees several times over the season and take only the cherries that are ripe.",
    steps: [
      { name: "Selective picking", text: "Only deep red, fully ripe cherries are picked by hand. Green and half-ripe cherries are left on the branch to ripen." },
      { name: "First sorting", text: "Before delivery, the cherries are sorted again to take out unripe, overripe, dry and damaged ones, along with leaves and twigs." },
      { name: "Delivery the same day", text: "Each delivery is weighed and recorded against the farmer's name, then taken for pulping the same day, before the fruit can start to ferment." },
    ],
    why: "Ripe cherries hold the most sugar and flavour. A few unripe or spoilt cherries are enough to give a whole batch a bitter or sour taste.",
  },
  {
    id: "wet-mill",
    title: "Wet mill processing",
    summary:
      "At the wet mill the fruit is removed from the seed, which is the coffee bean, and the bean is cleaned and dried in its thin protective skin, called parchment.",
    steps: [
      { name: "Floating", text: "Cherries are put in water. Sound cherries sink, while light and defective ones float and are taken off." },
      { name: "Pulping", text: "A pulping machine strips off the red skin and most of the fruit, leaving the beans covered in a sticky layer called mucilage." },
      { name: "Fermentation", text: "The beans rest in tanks until natural fermentation loosens the mucilage. How long this takes depends on the temperature, so it is checked by hand." },
      { name: "Washing", text: "The beans are washed in clean water along channels. The heavier, denser beans settle and are kept apart from the lighter ones." },
      { name: "Drying", text: "The parchment coffee is spread thinly on raised drying tables, turned often and covered at night and in the rain, until it is dry enough to store, at around 10 to 12 percent moisture." },
    ],
    why: "Careful washing and slow, even drying give washed Arabica its clean, bright taste and stop mould from forming.",
  },
  {
    id: "dry-mill",
    title: "Dry mill processing",
    summary:
      "Once the parchment coffee has rested, the dry mill takes off the last layers and grades the beans, turning parchment into green coffee ready for sale.",
    steps: [
      { name: "Cleaning", text: "Stones, sticks, dust and other foreign matter are removed from the parchment before it goes into the machines." },
      { name: "Hulling", text: "A huller cracks and removes the dry parchment skin. Some coffee is also polished to remove the fine silver skin underneath." },
      { name: "Grading by size", text: "The beans pass over screens with holes of different sizes, so beans of the same size are kept together and roast evenly." },
      { name: "Grading by weight", text: "Density tables separate the heavy, well-formed beans from the light, hollow or underdeveloped ones." },
      { name: "Moisture check", text: "The moisture of each lot is measured again, so the coffee stays stable in storage and in transport." },
    ],
    why: "Beans of the same size and density roast at the same rate, which gives an even cup from the first bag of a lot to the last.",
  },
  {
    id: "sorting",
    title: "Green bean sorting",
    summary:
      "The last step is sorting the green beans by hand, bean by bean, on long tables, to take out any defect the machines have missed.",
    steps: [
      { name: "Picking out defects", text: "Sorters remove black, sour, broken, insect-damaged, shrivelled and pale beans, as well as shells and any foreign matter left." },
      { name: "Checking a sample", text: "A sample of each lot is checked and its defects counted, to confirm the lot meets its grade before it is bagged." },
      { name: "Bagging and labelling", text: "The sorted green coffee is bagged and labelled with its lot code, then stored off the floor in a cool, dry place until it is roasted or sold." },
    ],
    why: "A single defective bean can spoil the taste of a whole cup. Hand sorting is slow work, but it is what makes a clean, high-grade coffee.",
  },
];

const fr: Stage[] = [
  {
    id: "harvesting",
    title: "Récolte",
    summary:
      "Les cerises d'un même arbre ne mûrissent pas toutes en même temps. Les cueilleurs repassent donc plusieurs fois sur les mêmes arbres pendant la saison et ne prennent que les cerises mûres.",
    steps: [
      { name: "Cueillette sélective", text: "Seules les cerises rouge foncé, bien mûres, sont cueillies à la main. Les cerises vertes ou à moitié mûres restent sur la branche." },
      { name: "Premier tri", text: "Avant la livraison, les cerises sont triées à nouveau pour retirer celles qui sont vertes, trop mûres, sèches ou abîmées, ainsi que les feuilles et les brindilles." },
      { name: "Livraison le jour même", text: "Chaque livraison est pesée et enregistrée au nom de l'agriculteur, puis dépulpée le jour même, avant que le fruit ne commence à fermenter." },
    ],
    why: "Les cerises mûres contiennent le plus de sucre et d'arôme. Quelques cerises vertes ou gâtées suffisent à donner un goût amer ou aigre à tout un lot.",
  },
  {
    id: "wet-mill",
    title: "Traitement par voie humide",
    summary:
      "À la station de lavage, on retire le fruit autour de la graine, qui est le grain de café. Le grain est ensuite lavé et séché dans sa fine enveloppe protectrice, appelée parche.",
    steps: [
      { name: "Flottaison", text: "Les cerises sont mises dans l'eau. Les bonnes cerises coulent, tandis que les cerises légères ou défectueuses flottent et sont retirées." },
      { name: "Dépulpage", text: "Une dépulpeuse enlève la peau rouge et la plus grande partie du fruit. Les grains restent couverts d'une couche collante, le mucilage." },
      { name: "Fermentation", text: "Les grains reposent dans des bacs jusqu'à ce que la fermentation naturelle détache le mucilage. La durée dépend de la température, on la vérifie donc à la main." },
      { name: "Lavage", text: "Les grains sont lavés à l'eau propre dans des canaux. Les grains les plus lourds et les plus denses se déposent et sont séparés des plus légers." },
      { name: "Séchage", text: "Le café en parche est étalé en couche fine sur des claies surélevées, retourné souvent et couvert la nuit et sous la pluie, jusqu'à environ 10 à 12 % d'humidité." },
    ],
    why: "Un lavage soigné et un séchage lent et régulier donnent à l'Arabica lavé son goût net et vif, et empêchent la moisissure.",
  },
  {
    id: "dry-mill",
    title: "Traitement par voie sèche",
    summary:
      "Après le repos du café en parche, l'usine de déparchage enlève les dernières enveloppes et calibre les grains. Le café en parche devient du café vert prêt à la vente.",
    steps: [
      { name: "Nettoyage", text: "Les pierres, les brindilles, la poussière et les autres corps étrangers sont retirés avant le passage dans les machines." },
      { name: "Déparchage", text: "Une décortiqueuse casse et retire la parche sèche. Une partie du café est aussi polie pour enlever la fine pellicule argentée en dessous." },
      { name: "Calibrage par taille", text: "Les grains passent sur des grilles à trous de tailles différentes, pour garder ensemble les grains de même taille, qui torréfient de façon égale." },
      { name: "Tri par densité", text: "Des tables densimétriques séparent les grains lourds et bien formés des grains légers, creux ou mal développés." },
      { name: "Contrôle de l'humidité", text: "L'humidité de chaque lot est mesurée à nouveau, pour que le café reste stable au stockage et pendant le transport." },
    ],
    why: "Des grains de même taille et de même densité torréfient au même rythme, ce qui donne une tasse régulière du premier au dernier sac d'un lot.",
  },
  {
    id: "sorting",
    title: "Tri du café vert",
    summary:
      "La dernière étape est le tri manuel du café vert, grain par grain, sur de longues tables, pour retirer les défauts que les machines n'ont pas enlevés.",
    steps: [
      { name: "Retrait des défauts", text: "Les trieuses retirent les grains noirs, aigres, cassés, piqués par les insectes, ridés ou pâles, ainsi que les coques et les corps étrangers restants." },
      { name: "Contrôle d'un échantillon", text: "Un échantillon de chaque lot est contrôlé et ses défauts sont comptés, pour vérifier que le lot correspond à sa qualité avant la mise en sac." },
      { name: "Mise en sac et étiquetage", text: "Le café vert trié est mis en sac et étiqueté avec son code de lot, puis stocké au-dessus du sol, dans un endroit frais et sec, jusqu'à la torréfaction ou la vente." },
    ],
    why: "Un seul grain défectueux peut gâcher le goût de toute une tasse. Le tri à la main est un travail lent, mais c'est lui qui donne un café propre et de haute qualité.",
  },
];

export function getStages(lang: Lang): Stage[] {
  return lang === "fr" ? fr : en;
}
