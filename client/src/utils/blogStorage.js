export const getStoredBlogs = () => {
  let stored = localStorage.getItem('prabhu_blogs');
  if (!stored) {
    // Generate initial posts
    const basePosts = [
      {
        id: 1,
        slug: 'getting-started-fpv',
        title: 'Getting Started with FPV Drones in 2026',
        excerpt: 'A complete beginner guide to FPV drone flying, from choosing your first quad to mastering acro mode.',
        content: 'The drone industry in India is experiencing unprecedented growth, with applications spanning agriculture, surveillance, delivery logistics, and education. At Prabhu Drone R&D, we\'re at the forefront of this revolution, developing cutting-edge solutions that push the boundaries of what\'s possible.\n\nWhether you\'re a hobbyist looking to get started or a professional seeking to enhance your skills, the world of drones offers limitless possibilities. Stay tuned for more in-depth articles and tutorials.',
        category: 'Guides',
        date: '2026-06-15',
        readTime: '8 min',
        author: 'Prabhu Team',
        images: ['/drone-shots/fpv-racing.png', '/drone-shots/drone-flying-3.png'],
        video: 'https://www.youtube.com/watch?v=dF72kYQipGA'
      },
      {
        id: 2,
        slug: 'stem-drone-education',
        title: 'Why STEM Drone Labs Are the Future of Education',
        excerpt: 'How schools across India are integrating drone technology into their STEM curriculum.',
        content: 'Introducing drone technology in secondary and higher education stimulates interest in math, engineering, physics, and computer science. Our training kits enable students to build their own quadcopters from scratch and learn Python programming for automated path planning.',
        category: 'Education',
        date: '2026-06-10',
        readTime: '6 min',
        author: 'Dr. Anil Kumar',
        images: ['/drone-shots/campus-training.png', '/drone-shots/students-drone.png'],
        video: ''
      },
      {
        id: 3,
        slug: 'uav-testing-best-practices',
        title: 'UAV Testing: Best Practices for Reliability',
        excerpt: 'Professional testing protocols to ensure your UAV performs flawlessly in the field.',
        content: 'Field testing must be rigorous and cover multiple scenarios. This includes environmental stress testing, radio link margin evaluation, propulsion test bench checks, and battery discharge curves.',
        category: 'Technical',
        date: '2026-06-05',
        readTime: '10 min',
        author: 'R&D Team',
        images: ['/drone-shots/lab-interior.png', '/drone-shots/aerial-shot.png'],
        video: ''
      },
      {
        id: 4,
        slug: '3d-printing-drone-parts',
        title: '3D Printing Custom Drone Parts: A How-To Guide',
        excerpt: 'Design and print your own drone accessories, mounts, and replacement parts.',
        content: 'FDM 3D printing is an invaluable prototyping and customized parts tool. From TPU camera mounts to custom carbon-infused PLA landing gear, we break down optimal slicer parameters.',
        category: 'Tutorials',
        date: '2026-05-28',
        readTime: '12 min',
        author: 'Prabhu Team',
        images: ['/drone-shots/surveillance-shot.png'],
        video: ''
      },
      {
        id: 5,
        slug: 'surveillance-drones-india',
        title: 'Surveillance Drones in India: Regulations & Opportunities',
        excerpt: 'Understanding the regulatory landscape for commercial drone operations in India.',
        content: 'Commercial operations in India require compliance with local airspace frameworks. Discover how to register for UIN and navigate the digital airspace map.',
        category: 'Industry',
        date: '2026-05-20',
        readTime: '7 min',
        author: 'Legal Team',
        images: ['/drone-shots/surveillance-shot.png'],
        video: ''
      },
      {
        id: 6,
        slug: 'drone-battery-care',
        title: 'LiPo Battery Care: Extend Your Drone Battery Life',
        excerpt: 'Essential tips for charging, storing, and maintaining your drone batteries safely.',
        content: 'LiPo batteries require specific safety handling. Never leave them fully charged for long periods. Utilize storage charge functions and inspect internal resistance regularly.',
        category: 'Guides',
        date: '2026-05-15',
        readTime: '5 min',
        author: 'Prabhu Team',
        images: ['/drone-shots/drone-flying-1.png'],
        video: ''
      }
    ];

    // Generate 20 more dummy posts to demonstrate pagination (20 posts per page limit)
    const dummyCats = ['Guides', 'Education', 'Technical', 'Tutorials', 'Industry'];
    const dummyTitles = [
      'Advanced Aerodynamics for Multi-Rotor UAVs',
      'Implementing PID Tuning on Betaflight',
      'Precision Agriculture: Drone Mapping Workflows',
      'Developing Autonomous Obstacle Avoidance Systems',
      'Thermal Imaging in Search and Rescue Operations',
      'Carbon Fiber vs. Aluminum: Choosing Drone Frames',
      'Custom Motor ESC Calibration Guide',
      'Vibration Isolation Techniques for Drone Cameras',
      'Overview of DGCA Rules and Digital Sky Platform',
      'Telemetry Systems: Long-Range Link Setup',
      'Thermal Camera Calibration on Enterprise Drones',
      'Multi-spectral Sensors for Agricultural Mapping',
      'Designing Lightweight Custom Propellers',
      'How to Calibrate GPS Compass Module Correctly',
      'Drone ESC Telemetry Setup via Betaflight',
      'Integrating LiDAR Scanners on Custom UAVs',
      'Night-time Drone Flight Operation Best Practices',
      'LiPo Battery Charger Calibration Checklist',
      '3D Printing Carbon Fiber Drone Arms',
      'Designing Carbon Fiber Custom Drone Plates'
    ];

    const generated = [...basePosts];
    for (let i = 0; i < dummyTitles.length; i++) {
      const idx = i + 7;
      const title = dummyTitles[i];
      const category = dummyCats[i % dummyCats.length];
      const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
      generated.push({
        id: idx,
        slug,
        title,
        excerpt: `Discover the best practices and tutorials on ${title.toLowerCase()} for commercial and hobbyists.`,
        content: `Detailed guide and comprehensive tutorial explaining the fundamentals, setup processes, and step-by-step procedures to optimize ${title.toLowerCase()}.\n\nThis article outlines everything you need to build, test, and deploy with industrial-grade efficiency and reliability.`,
        category,
        date: new Date(Date.now() - i * 24 * 60 * 60 * 1000 - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        readTime: `${5 + (i % 8)} min`,
        author: i % 2 === 0 ? 'R&D Team' : 'Prabhu Team',
        images: [`/drone-shots/drone-flying-${(i % 5) + 1}.png`],
        video: ''
      });
    }

    localStorage.setItem('prabhu_blogs', JSON.stringify(generated));
    return generated;
  }
  return JSON.parse(stored);
};

export const saveStoredBlogs = (blogs) => {
  localStorage.setItem('prabhu_blogs', JSON.stringify(blogs));
};
