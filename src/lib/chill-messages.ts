
import {
  Coffee,
  Wind,
  Sparkles,
  BrainCircuit,
  Footprints,
  Clock8,
  AlarmClock,
  Clock,
  Presentation,
  NotebookPen,
  CalendarClock,
  Hourglass,
  MoveRight,
  AlertTriangle,
  Frown,
  Ghost,
  Utensils,
  Bed,
  Bot,
  Drama,
  FlaskConical,
  Beaker,
  HeartPulse,
  ThumbsUp
} from 'lucide-react';
import type { Message } from './messages';

export const greetingMessages: Message[] = [
  { text: "Uth ja bhai, subah ho gayi ☀️", icon: BrainCircuit },
  { text: "Good afternoon! Keep the momentum going 🔥", icon: BrainCircuit },
  { text: "Shaam ho gayi, din khatam 🌇", icon: BrainCircuit },
];

export const justStartedMessages: Message[] = [
  { text: "Class shuru ho gaya... chal na, attendance le raha hoga abhi 😬", icon: Footprints },
  { text: "Professor chill hai? Late entry kar sakte ho maybe 🤞", icon: ThumbsUp },
  { text: "Bas 5 minute late ho... speed walk activated 🚶💨", icon: Footprints },
];

export const runningClassMessages: Message[] = [
  { text: "Class chal raha hai, focus karle thoda 🧠", icon: BrainCircuit },
  { text: "Mid-lecture... hope you're not lost 👀", icon: NotebookPen },
];

export const almostOverMessages: Message[] = [
  { text: "Uhh... class khatam hone wala hai 😬", icon: Frown },
  { text: "Bas thoda time bacha hai... dramatic late entry karega kya? 🎭", icon: Drama },
];

export const labMessages: Message[] = [
    { text: "Lab class miss kiya? Back lagne ke chances high 📉", icon: FlaskConical },
    { text: "Lab mein proxy chalta nahi bhai, jaake dikh ja 😵‍💫", icon: Beaker },
    { text: "Aaj lab hai... machines ke saath romance time 🤖❤️", icon: HeartPulse },
];

export const upcomingClassMessages: Message[] = [
  { text: "{time} mein class hai. Ready ho ja 📚", icon: Hourglass },
  { text: "Aagey {course} hai {venue} pe. Time pe pahuch jana!", icon: CalendarClock },
  { text: "Class hai thodi der mein, bhul mat jana 📍", icon: MoveRight },
];

export const freeTimeMessages: Message[] = [
  { text: "Free slot mil gaya bhai! Cafe ya hostel? 🛋️☕", icon: Coffee },
  { text: "No class rn. PUBG ya nap? 💤", icon: Bed },
  { text: "Bohot padh liya, thoda campus walk maar le 🍃", icon: Wind },
  { text: "Time for a quick break. You've earned it!", icon: Sparkles },
];

export const lazyDayMessages: Message[] = [
  { text: "Bas ek do class hai aaj? Mauj hai bhai 🍀", icon: Sparkles },
  { text: "Halka fulka din hai. So ja ya side project karle 😴", icon: Wind },
];

export const packedDayMessages: Message[] = [
    { text: "Tu to poora din phasa hua hai yaar 📚🧠", icon: BrainCircuit },
    { text: "5 back-to-back lectures? Insaan hai tu ya robot? 🤖", icon: Bot },
];

export const workingDayRoastMessages: Message[] = [
  { text: "Saturday ko class? IITISM moment 💀", icon: Frown },
  { text: "Kya working Saturday hai? Bro sab chhodke so ja 🛏️", icon: Bed },
  { text: "Weekend pe class? Someone hates fun.", icon: Ghost },
];

export const lunchTimeMessages: Message[] = [
  { text: "Lunch time! Khana kha le bhai.", icon: Utensils },
  { text: "Break hai, kuch khaale jaake.", icon: Utensils },
];
