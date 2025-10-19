// Mock data for Alpha Wash

export const fragrances = [
  {
    id: 'original',
    name: 'Cedar & Steel',
    subtitle: 'ORIGINAL',
    description: 'Woody • Clean • Bold',
    fullDescription: 'A masculine blend of cedarwood and clean musk that embodies strength and sophistication. Perfect for the modern man who demands excellence in every detail.',
    image: 'https://customer-assets.emergentagent.com/job_clean-alpha/artifacts/w3trhjxc_IMG_1136.jpeg',
    pods: 40,
    notes: ['Cedarwood', 'Clean Musk', 'Sandalwood', 'Amber']
  },
  {
    id: 'rush',
    name: 'Marine Citrus & Musk',
    subtitle: 'RUSH',
    description: 'Fresh • Aquatic • Energizing',
    fullDescription: 'An invigorating fusion of ocean breeze and zesty citrus with a bold musk finish. For men who live life at full speed and never settle.',
    image: 'https://customer-assets.emergentagent.com/job_clean-alpha/artifacts/o7rf30lg_IMG_1136.jpeg',
    pods: 40,
    notes: ['Marine Accord', 'Bergamot', 'Lemon Zest', 'White Musk']
  }
];

export const brandStory = {
  mission: "Alpha isn't just a wash — it's a mindset.",
  description: "Alpha Wash was born from a simple question: Why should men settle for generic laundry detergent when everything else in their life is premium? We created a detergent that doesn't just clean — it makes your clothes smell like you mean business.",
  values: [
    {
      title: 'Bold Fragrances',
      description: 'Cologne-quality scents that last all day'
    },
    {
      title: 'Premium Quality',
      description: 'Powerful cleaning that protects your clothes'
    },
    {
      title: 'Designed for Men',
      description: 'Because your laundry routine should be masculine'
    }
  ]
};

export const socialLinks = [
  { name: 'Instagram', url: 'https://instagram.com/alphawash', icon: 'Instagram' },
  { name: 'TikTok', url: 'https://tiktok.com/@alphawash', icon: 'Music' },
  { name: 'YouTube', url: 'https://youtube.com/@alphawash', icon: 'Youtube' }
];

// Mock function to simulate waitlist signup
export const mockWaitlistSignup = async (email, name) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Mock waitlist signup:', { email, name });
      resolve({ success: true, message: 'Successfully joined the waitlist!' });
    }, 1000);
  });
};

// Mock function to simulate contact form
export const mockContactSubmit = async (data) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Mock contact form:', data);
      resolve({ success: true, message: 'Message sent successfully!' });
    }, 1000);
  });
};

// Concept Videos - Easy to add more videos
export const conceptVideos = [
  {
    id: 1,
    title: 'Alpha Wash Concept',
    description: 'Experience the bold fragrance and premium quality of Alpha Wash.',
    videoUrl: 'https://customer-assets.emergentagent.com/job_clean-alpha/artifacts/1o7gm6iv_download.mp4',
    thumbnail: null, // Optional: Add thumbnail URL if you have one
    date: 'January 2025'
  }
  // TO ADD MORE VIDEOS: Simply add new objects here following the same structure:
  // {
  //   id: 2,
  //   title: 'Video Title',
  //   description: 'Video description',
  //   videoUrl: 'your-video-url',
  //   thumbnail: 'optional-thumbnail-url',
  //   date: 'Month Year'
  // }
];