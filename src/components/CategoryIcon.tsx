import React from 'react';
import {
  Sparkles,
  Wrench,
  Zap,
  Truck,
  Package,
  Hammer,
  HardHat,
  Monitor,
  Car,
  Scissors,
  Camera,
  Layers,
  LucideProps
} from 'lucide-react';

interface CategoryIconProps extends LucideProps {
  name: string;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({ name, ...props }) => {
  switch (name?.toLowerCase()) {
    case 'sparkles':
    case 'cleaning':
      return <Sparkles {...props} />;
    case 'wrench':
    case 'plumbing':
      return <Wrench {...props} />;
    case 'zap':
    case 'electrical':
      return <Zap {...props} />;
    case 'truck':
    case 'moving':
      return <Truck {...props} />;
    case 'package':
    case 'delivery':
      return <Package {...props} />;
    case 'hammer':
    case 'repair':
      return <Hammer {...props} />;
    case 'hardhat':
    case 'construction':
      return <HardHat {...props} />;
    case 'monitor':
    case 'computer':
      return <Monitor {...props} />;
    case 'car':
      return <Car {...props} />;
    case 'scissors':
    case 'beauty':
      return <Scissors {...props} />;
    case 'camera':
    case 'photography':
      return <Camera {...props} />;
    default:
      return <Layers {...props} />;
  }
};
