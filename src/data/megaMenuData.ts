export interface Subcategory {
  id: number;
  title: string;
  image: string;
  products: string[];
}

export interface Category {
  id: number;
  name: string;
  subcategories: Subcategory[];
}

export const megaMenuData: Category[] = [
  {
    id: 1,
    name: "Cameras",
    subcategories: [
      {
        id: 1,
        title: "Wire-Free Cameras",
        image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=400&h=250&q=80",
        products: ["AOV PT Pro", "Cell PT 2C Series", "Cell 3C All In One Series"]
      },
      {
        id: 2,
        title: "Wi-Fi-Indoor Cameras",
        image: "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=400&h=250&q=80",
        products: ["Ranger 2 Series", "Ranger Mini", "Ranger 2 Dual", "Rex VT Series"]
      },
      {
        id: 3,
        title: "Wi-Fi-Outdoor Cameras",
        image: "https://images.unsplash.com/photo-1522273400909-fd1a8f77637e?auto=format&fit=crop&w=400&h=250&q=80",
        products: ["Cruiser 2C", "Cruiser Dual 2 Series", "Cruiser Triple", "Bullet 3"]
      },
      {
        id: 4,
        title: "4G Cameras",
        image: "https://images.unsplash.com/photo-1506376443850-60989f41a00d?auto=format&fit=crop&w=400&h=250&q=80",
        products: ["Cruiser Dual 4G", "Cruiser 4G"]
      },
      {
        id: 5,
        title: "PoE Cameras",
        image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=400&h=250&q=80",
        products: ["Bullet Lite PoE", "Dome Lite PoE", "Cruiser PoE Series"]
      }
    ]
  },
  {
    id: 2,
    name: "Doorbells & Door Viewers",
    subcategories: [
      {
        id: 1,
        title: "Video Doorbells",
        image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=400&h=250&q=80",
        products: ["Video Doorbell DB60", "Video Doorbell DB61i", "Cell Doorbell Series"]
      },
      {
        id: 2,
        title: "Smart Door Viewers",
        image: "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=400&h=250&q=80",
        products: ["Door Viewer DV1", "Door Viewer DV2 Pro"]
      }
    ]
  },
  {
    id: 3,
    name: "Smart Locks",
    subcategories: [
      {
        id: 1,
        title: "Fingerprint Locks",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&h=250&q=80",
        products: ["Light1-vip", "Smart Lock K2 Series", "Smart Lock K3 Pro"]
      },
      {
        id: 2,
        title: "Keypad Smart Locks",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&h=250&q=80",
        products: ["Keypad Lock 2E", "Keypad Lock 2 Pro"]
      }
    ]
  },
  {
    id: 4,
    name: "Imou Link",
    subcategories: [
      {
        id: 1,
        title: "Router & Mesh Systems",
        image: "https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=400&h=250&q=80",
        products: ["Mesh Wi-Fi System", "4G LTE Router", "Imou Router AX3000"]
      }
    ]
  },
  {
    id: 5,
    name: "Imou IoT",
    subcategories: [
      {
        id: 1,
        title: "Smart Lighting",
        image: "https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=400&h=250&q=80",
        products: ["Smart Bulb B5 Series", "Smart LED Strip L5"]
      },
      {
        id: 2,
        title: "Smart Power & Sensors",
        image: "https://images.unsplash.com/photo-1616440347437-b1c73416efc2?auto=format&fit=crop&w=400&h=250&q=80",
        products: ["Smart Plug P5 Series", "Motion Sensor Pro", "Door/Window Sensor"]
      }
    ]
  },
  {
    id: 6,
    name: "Imou Robots",
    subcategories: [
      {
        id: 1,
        title: "Robot Vacuums",
        image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=400&h=250&q=80",
        products: ["Robot Vacuum RV1", "Robot Vacuum RV2 Series", "Self-Empty Robot Vacuum L11"]
      }
    ]
  },
  {
    id: 7,
    name: "Accessories",
    subcategories: [
      {
        id: 1,
        title: "Power Solutions",
        image: "https://images.unsplash.com/photo-1616440347437-b1c73416efc2?auto=format&fit=crop&w=400&h=250&q=80",
        products: ["Solar Panel Kit", "Chime Accessory Series", "Camera Power Cables"]
      },
      {
        id: 2,
        title: "Mounts & Storage",
        image: "https://images.unsplash.com/photo-1616440347437-b1c73416efc2?auto=format&fit=crop&w=400&h=250&q=80",
        products: ["Bracket Wall Mount Set", "MicroSD Card 256GB", "Silicone Protective Covers"]
      }
    ]
  }
];
