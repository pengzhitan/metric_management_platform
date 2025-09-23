import { motion } from 'framer-motion';
import { Button } from 'antd';
import { ArrowRight, LucideIcon } from 'lucide-react';
import { useState } from 'react';
import DomainVisual from './DomainVisual';

interface DomainCardProps {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  gradient: string;
  index: number;
  onClick?: () => void;
}

const DomainCard: React.FC<DomainCardProps> = ({
  id,
  title,
  description,
  icon: Icon,
  color,
  gradient,
  index,
  onClick,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative group cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,

      }}
      whileHover={{
        y: -8,
        transition: { duration: 0.3 },
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={onClick}
    >
      {/* Card Container */}
      <div className="relative w-full h-60 sm:h-64 md:h-68 lg:h-72 rounded-xl overflow-hidden bg-white/10 backdrop-blur-sm border border-white/20 shadow-tech group-hover:shadow-tech-hover transition-all duration-300">
        {/* Background Gradient */}
        <div
          className={`absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-300 ${gradient}`}
        />

        {/* Animated Background Pattern */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute -top-10 -right-10 w-20 h-20 rounded-full bg-white/10"
            animate={{
              scale: isHovered ? 1.2 : 1,
              rotate: isHovered ? 180 : 0,
            }}
            transition={{ duration: 0.3 }}
          />
          <motion.div
            className="absolute -bottom-5 -left-5 w-16 h-16 rounded-full bg-white/5"
            animate={{
              scale: isHovered ? 1.3 : 1,
              rotate: isHovered ? -90 : 0,
            }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 p-6 h-full flex flex-col justify-between">
          {/* Icon and Title */}
          <div className="space-y-4">
            <motion.div
              className="flex items-center justify-center"
              animate={{
                scale: isHovered ? 1.05 : 1,
              }}
              transition={{ duration: 0.3 }}
            >
              <DomainVisual 
                domainId={id} 
                isHovered={isHovered}
                className="drop-shadow-2xl"
              />
            </motion.div>

            <div>
              <motion.h3
                className="text-xl font-bold text-white mb-2"
                animate={{
                  x: isHovered ? 4 : 0,
                }}
                transition={{ duration: 0.3 }}
              >
                {title}
              </motion.h3>
              <motion.p
                className="text-white/80 text-sm leading-relaxed"
                animate={{
                  x: isHovered ? 4 : 0,
                }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                {description}
              </motion.p>
            </div>
          </div>

          {/* Action Button */}
          <motion.div
            className="flex items-center justify-between mt-4"
            animate={{
              y: isHovered ? -4 : 0,
            }}
            transition={{ duration: 0.3 }}
          >
            <Button
              type="text"
              className="text-white/90 hover:text-white px-2 py-1 h-auto font-medium flex items-center space-x-2 group/btn min-w-0 flex-shrink-0"
            >
              <span className="whitespace-nowrap">查看更多</span>
              <motion.div
                animate={{
                  x: isHovered ? 4 : 0,
                }}
                transition={{ duration: 0.3 }}
              >
                <ArrowRight className="w-4 h-4 flex-shrink-0" />
              </motion.div>
            </Button>

            {/* Progress Indicator */}
            <motion.div
              className="w-8 h-1 bg-white/20 rounded-full overflow-hidden"
              initial={{ width: 0 }}
              animate={{
                width: isHovered ? 32 : 24,
              }}
              transition={{ duration: 0.4 }}
            >
              <motion.div
                className="h-full bg-white/60 rounded-full"
                initial={{ width: '0%' }}
                animate={{
                  width: isHovered ? '100%' : '60%',
                }}
                transition={{ duration: 0.4 }}
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Hover Overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Glow Effect */}
      <motion.div
        className={`absolute inset-0 rounded-xl ${gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 -z-10`}
        animate={{
          scale: isHovered ? 1.05 : 1,
        }}
        transition={{ duration: 0.5 }}
      />
    </motion.div>
  );
};

export default DomainCard;