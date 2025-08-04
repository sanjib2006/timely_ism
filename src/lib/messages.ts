
import {
  Coffee,
  Wind,
  Sparkles,
  BrainCircuit,
  Tv,
  Sun,
  Moon,
  Sunrise,
  Sunset,
  Smile,
  AlarmClock,
  Footprints,
  Clock8,
  Clock,
  Presentation,
  NotebookPen,
  CalendarClock,
  Hourglass,
  MoveRight,
  AlertTriangle,
  Frown,
  Ghost,
  Utensils
} from 'lucide-react';

export interface Message {
  text: string;
  icon: React.ElementType;
}

export const greetingMessages: Message[] = [
  { text: "Good morning, sunshine ☀️", icon: Sunrise },
  { text: "Rise and grind. Time to own the day!", icon: Sun },
  { text: "Good afternoon! Keep the momentum going 🔥", icon: Sun },
  { text: "Evening already? Day’s almost done 🌇", icon: Sunset },
  { text: "Late night? Night owl mode activated 🦉", icon: Moon },
  { text: "You’re back! Let’s make this session count 😎", icon: Smile },
];

export const justStartedMessages: Message[] = [
  { text: "Your class just started. Hurry up to {venue}!", icon: Footprints },
  { text: "You’ve just made it. Now, find a seat 😅", icon: Clock8 },
  { text: "Lecture began a few mins ago — don’t miss the intro!", icon: AlarmClock },
  { text: "You’re slightly late. Pretend you’ve been here 🤫", icon: Footprints },
];

export const runningClassMessages: Message[] = [
  { text: "Class is currently ongoing 🧠", icon: Clock },
  { text: "You’re mid-lecture. Focus mode on!", icon: Presentation },
  { text: "Running now: hope you’re not too late 👀", icon: NotebookPen },
  { text: "Still in progress — better catch the rest!", icon: Clock },
];

export const almostOverMessages: Message[] = [
    { text: "Uhh... class is almost over 😬", icon: Frown },
    { text: "Only a few mins left. Worth a dramatic late entry? 🎭", icon: Ghost },
    { text: "Almost done! You can practically taste freedom.", icon: Smile },
];

export const upcomingClassMessages: Message[] = [
  { text: "Next class in {time}. Get ready 📚", icon: Hourglass },
  { text: "Upcoming: {course} at {venue}. Be on time!", icon: CalendarClock },
  { text: "You’ve got a class starting soon — don’t forget 📍", icon: MoveRight },
  { text: "Class in {time} — pack your bag!", icon: Hourglass },
];

export const freeTimeMessages: Message[] = [
  { text: "No class right now. Breathe. Recharge.", icon: Coffee },
  { text: "Free slot! Grab some chai or chill with friends.", icon: Coffee },
  { text: "A wild free hour appeared! What will you do?", icon: Wind },
  { text: "Time for a quick break. You've earned it!", icon: Sparkles },
  { text: "Brain-loading break... please wait.", icon: BrainCircuit },
  { text: "Quick nap opportunity detected. Engage?", icon: BrainCircuit },
  { text: "Perfect time to catch up on that one series.", icon: Tv },
  { text: "Academic silence. Enjoy the peace ✌️", icon: Sparkles },
];

export const lazyDayMessages: Message[] = [
  { text: "Just one class today? Lucky you 🍀", icon: Sparkles },
  { text: "Light schedule today. Maybe nap or grind side projects 😴", icon: Wind },
  { text: "Looks like a pretty chill day. Enjoy it!", icon: Sparkles },
  { text: "Low-pressure day — perfect for a side quest 🎮", icon: Tv },
  { text: "Nothing intense today. Use it well 💡", icon: Coffee },
];

export const workingDayRoastMessages: Message[] = [
  { text: "Is it a working Saturday? Tragic 💀", icon: Frown },
  { text: "Happy weekend! Just kidding. You have class 😢", icon: AlertTriangle },
  { text: "Weekend plans? LOL. Time to attend a lecture.", icon: Ghost },
  { text: "Technically a holiday... but surprise! Lecture time 🤡", icon: AlertTriangle },
  { text: "Working day on a weekend? Somebody hates fun.", icon: Frown },
];

export const lunchTimeMessages: Message[] = [
  { text: "It's lunch time! Go grab a bite.", icon: Utensils },
  { text: "Lunch break! Fuel up for the rest of the day.", icon: Utensils },
  { text: "Time to eat. Don't skip lunch!", icon: Utensils },
];
