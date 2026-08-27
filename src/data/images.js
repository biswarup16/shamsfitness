// Centralized image configuration — replace files in public/images/ to update site imagery

const img = (filename) => `/images/${filename}`;

export const images = {
  hero: img('hero-gym.jpg'),

  about: {
    main: img('hero-gym.jpg'),
    spa: img('spa.jpg'),
    massage: img('massage.jpg'),
    sauna: img('sauna.jpg'),
  },

  services: {
    gymWorkout: img('gym-workout.jpg'),
    spaTherapy: img('spa.jpg'),
    steamSauna: img('steam-sauna.jpg'),
    yoga: img('yoga.jpg'),
    weightManagement: img('weight-management.jpg'),
    bodyBuilding: img('bodybuilding.jpg'),
  },

  gallery: [
    { id: 1, category: 'gym', src: img('hero-gym.jpg'), alt: 'Modern gym floor with premium equipment', aspect: 'landscape' },
    { id: 2, category: 'gym', src: img('athlete-training.jpg'), alt: 'Athlete performing strength training', aspect: 'portrait' },
    { id: 3, category: 'spa', src: img('spa.jpg'), alt: 'Luxury spa relaxation area', aspect: 'landscape' },
    { id: 4, category: 'spa', src: img('massage.jpg'), alt: 'Professional massage therapy session', aspect: 'portrait' },
    { id: 5, category: 'trainers', src: img('trainer-client.jpg'), alt: 'Personal trainer guiding a client', aspect: 'landscape' },
    { id: 6, category: 'facilities', src: img('sauna.jpg'), alt: 'Steam and sauna facility', aspect: 'portrait' },
    { id: 7, category: 'wellness', src: img('yoga.jpg'), alt: 'Yoga and meditation session', aspect: 'landscape' },
    { id: 8, category: 'gym', src: img('bodybuilding.jpg'), alt: 'Bodybuilding training zone', aspect: 'portrait' },
    { id: 9, category: 'facilities', src: img('gym-workout.jpg'), alt: 'Cardio and fitness facilities', aspect: 'landscape' },
    { id: 10, category: 'wellness', src: img('wellness.jpg'), alt: 'Wellness and recovery lounge', aspect: 'portrait' },
    { id: 11, category: 'trainers', src: img('trainer-male.jpg'), alt: 'Expert fitness coach in action', aspect: 'landscape' },
    { id: 12, category: 'spa', src: img('spa-room.jpg'), alt: 'Spa wellness treatment room', aspect: 'portrait' },
  ],

  trainers: {
    arjun: img('trainer-male.jpg'),
    rahul: img('trainer-client.jpg'),
    priya: img('trainer-female.jpg'),
    imran: img('athlete-training.jpg'),
  },

  aboutPage: {
    hero: img('hero-gym.jpg'),
    team: img('team.jpg'),
  },

  servicesPage: {
    hero: img('gym-workout.jpg'),
  },

  contact: {
    map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3580.0!2d92.8565!3d26.0036!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3745b8c8c8c8c8c9%3A0x0!2sHojai%2C%20Assam!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  },
};

export default images;
