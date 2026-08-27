import {
  Dumbbell,
  Flower2,
  Flame,
  Leaf,
  Scale,
  Trophy,
} from 'lucide-react';
import { images } from './images';

export const services = [
  {
    id: 'gym-workout',
    title: 'Gym Workout',
    description:
      'Access premium strength and cardio equipment in a motivating environment designed for serious results.',
    image: images.services.gymWorkout,
    icon: Dumbbell,
  },
  {
    id: 'spa-therapy',
    title: 'Spa Therapy',
    description:
      'Rejuvenate with therapeutic spa treatments that restore balance to body and mind after intense training.',
    image: images.services.spaTherapy,
    icon: Flower2,
  },
  {
    id: 'steam-sauna',
    title: 'Steam & Sauna',
    description:
      'Detoxify and recover in our premium steam rooms and sauna facilities for complete muscle relaxation.',
    image: images.services.steamSauna,
    icon: Flame,
  },
  {
    id: 'yoga-meditation',
    title: 'Yoga & Meditation',
    description:
      'Find inner calm through guided yoga sessions and meditation practices for holistic wellness.',
    image: images.services.yoga,
    icon: Leaf,
  },
  {
    id: 'weight-management',
    title: 'Weight Management',
    description:
      'Structured programs combining training and nutrition guidance to help you reach your ideal weight.',
    image: images.services.weightManagement,
    icon: Scale,
  },
  {
    id: 'body-building',
    title: 'Body Building',
    description:
      'Dedicated zones and expert coaching for muscle development, competition prep, and physique goals.',
    image: images.services.bodyBuilding,
    icon: Trophy,
  },
];

export const featureStrip = [
  {
    title: 'Gym & Fitness',
    description:
      'State-of-the-art equipment for strength, endurance and overall fitness.',
    icon: Dumbbell,
  },
  {
    title: 'Spa & Wellness',
    description:
      'Relax your body and mind with premium spa and wellness therapies.',
    icon: Flower2,
  },
  {
    title: 'Personal Training',
    description:
      'One-on-one programs tailored to your goals.',
    icon: Trophy,
  },
  {
    title: 'Nutrition Plan',
    description:
      'Personalized nutrition guidance to fuel your fitness journey.',
    icon: Scale,
  },
];

export default services;
