import {
  Camera, Video, Palette, GraduationCap, Cctv, Clapperboard, Film, Sparkles,
  Layers, Hand, ShieldCheck, MessageCircle, Phone, Mail, MapPin, Clock,
  Instagram, Facebook, Youtube, Linkedin, ArrowRight, Check, Quote, Menu, X,
  Network, Monitor, Users, BookOpen, Car, Bus, Armchair, Navigation, BellRing,
  CreditCard, Star, Receipt, Gift, Smartphone, type LucideProps,
} from "lucide-react";

const map = {
  camera: Camera, video: Video, palette: Palette, graduation: GraduationCap, cctv: Cctv,
  clapper: Clapperboard, film: Film, sparkles: Sparkles, layers: Layers, hand: Hand,
  shield: ShieldCheck, message: MessageCircle, phone: Phone, mail: Mail, pin: MapPin,
  clock: Clock, instagram: Instagram, facebook: Facebook, youtube: Youtube,
  linkedin: Linkedin, arrow: ArrowRight, check: Check, quote: Quote, menu: Menu, x: X,
  network: Network, monitor: Monitor, users: Users, book: BookOpen,
  car: Car, bus: Bus, armchair: Armchair, navigation: Navigation, bell: BellRing,
  card: CreditCard, star: Star, receipt: Receipt, gift: Gift, phone2: Smartphone,
};

export type IconName = keyof typeof map;

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = map[name as IconName] ?? Sparkles;
  return <Cmp aria-hidden {...props} />;
}