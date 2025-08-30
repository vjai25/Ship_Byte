import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styled from 'styled-components';
import { 
  HiDeviceMobile, 
  HiCloud, 
  HiLockClosed, 
  HiChartPie,
  HiClock,
  HiLocationMarker,
  HiCurrencyDollar,
  HiUserGroup
} from 'react-icons/hi';

const FeaturesSection = styled.section`
  padding: 6rem 2rem;
  background: var(--bg-primary);
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 4rem;
`;

const SectionTitle = styled(motion.h2)`
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 1rem;
`;

const SectionSubtitle = styled(motion.p)`
  font-size: 1.25rem;
  color: var(--text-secondary);
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const FeaturesContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const FeaturesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FeatureItem = styled(motion.div)`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.5rem;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  
  &:hover {
    background: var(--bg-secondary);
    border-color: var(--primary-color);
    transform: translateX(10px);
  }
  
  &.active {
    background: var(--bg-secondary);
    border-color: var(--primary-color);
    box-shadow: var(--shadow-md);
  }
`;

const FeatureIcon = styled.div`
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, var(--primary-color), var(--primary-light));
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  
  svg {
    color: white;
    font-size: 1.5rem;
  }
`;

const FeatureContent = styled.div`
  flex: 1;
`;

const FeatureTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
`;

const FeatureDescription = styled.p`
  color: var(--text-secondary);
  line-height: 1.6;
`;

const FeatureVisual = styled.div`
  position: relative;
  height: 500px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  @media (max-width: 768px) {
    height: 300px;
  }
`;

const VisualCard = styled(motion.div)`
  background: white;
  padding: 2rem;
  border-radius: 20px;
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--border-color);
  max-width: 400px;
  text-align: center;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: -10px;
    left: -10px;
    right: -10px;
    bottom: -10px;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    border-radius: 25px;
    z-index: -1;
    opacity: 0.1;
  }
`;

const VisualIcon = styled.div`
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  
  svg {
    color: white;
    font-size: 2.5rem;
  }
`;

const VisualTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 1rem;
`;

const VisualDescription = styled.p`
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const VisualStats = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
`;

const Stat = styled.div`
  text-align: center;
  padding: 1rem;
  background: var(--bg-secondary);
  border-radius: 12px;
`;

const StatNumber = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary-color);
  margin-bottom: 0.25rem;
`;

const StatLabel = styled.div`
  font-size: 0.875rem;
  color: var(--text-secondary);
`;

const Features = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: <HiDeviceMobile />,
      title: "Mobile-First Platform",
      description: "Access your logistics dashboard anywhere, anytime with our responsive mobile app.",
      visual: {
        icon: <HiDeviceMobile />,
        title: "Mobile Excellence",
        description: "Track shipments, manage orders, and access real-time updates on any device.",
        stats: [
          { number: "99.9%", label: "Uptime" },
          { number: "24/7", label: "Access" }
        ]
      }
    },
    {
      icon: <HiCloud />,
      title: "Cloud-Based Solutions",
      description: "Scalable cloud infrastructure ensures your operations grow without limitations.",
      visual: {
        icon: <HiCloud />,
        title: "Cloud Power",
        description: "Enterprise-grade cloud infrastructure with automatic scaling and global CDN.",
        stats: [
          { number: "50+", label: "Data Centers" },
          { number: "200ms", label: "Response Time" }
        ]
      }
    },
    {
      icon: <HiLockClosed />,
      title: "Enterprise Security",
      description: "Bank-level security protocols protect your data and transactions.",
      visual: {
        icon: <HiLockClosed />,
        title: "Security First",
        description: "End-to-end encryption, multi-factor authentication, and SOC 2 compliance.",
        stats: [
          { number: "256-bit", label: "Encryption" },
          { number: "99.99%", label: "Security Score" }
        ]
      }
    },
    {
      icon: <HiChartPie />,
      title: "Advanced Analytics",
      description: "Data-driven insights help optimize routes and reduce operational costs.",
      visual: {
        icon: <HiChartPie />,
        title: "Smart Analytics",
        description: "AI-powered analytics provide actionable insights for cost optimization.",
        stats: [
          { number: "30%", label: "Cost Reduction" },
          { number: "50%", label: "Efficiency Gain" }
        ]
      }
    },
    {
      icon: <HiClock />,
      title: "Real-Time Tracking",
      description: "Monitor your shipments with precision using GPS and IoT technology.",
      visual: {
        icon: <HiClock />,
        title: "Live Tracking",
        description: "Real-time GPS tracking with predictive ETA and automated notifications.",
        stats: [
          { number: "Real-time", label: "Updates" },
          { number: "5min", label: "Refresh Rate" }
        ]
      }
    },
    {
      icon: <HiLocationMarker />,
      title: "Global Network",
      description: "Access to a worldwide network of partners and logistics providers.",
      visual: {
        icon: <HiLocationMarker />,
        title: "Global Reach",
        description: "Connected to 500+ logistics partners across 200+ countries worldwide.",
        stats: [
          { number: "200+", label: "Countries" },
          { number: "500+", label: "Partners" }
        ]
      }
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const visualVariants = {
    hidden: { opacity: 0, scale: 0.8, rotateY: -15 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <FeaturesSection id="features">
      <Container>
        <SectionHeader>
          <SectionTitle
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Why Choose Freight Byte?
          </SectionTitle>
          <SectionSubtitle
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Discover the cutting-edge features that make Freight Byte the preferred choice 
            for modern logistics and freight management.
          </SectionSubtitle>
        </SectionHeader>

        <FeaturesContainer>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <FeaturesList>
              {features.map((feature, index) => (
                <FeatureItem
                  key={index}
                  variants={itemVariants}
                  className={activeFeature === index ? 'active' : ''}
                  onClick={() => setActiveFeature(index)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FeatureIcon>
                    {feature.icon}
                  </FeatureIcon>
                  <FeatureContent>
                    <FeatureTitle>{feature.title}</FeatureTitle>
                    <FeatureDescription>{feature.description}</FeatureDescription>
                  </FeatureContent>
                </FeatureItem>
              ))}
            </FeaturesList>
          </motion.div>

          <FeatureVisual>
            <AnimatePresence mode="wait">
              <VisualCard
                key={activeFeature}
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={visualVariants}
              >
                <VisualIcon>
                  {features[activeFeature].visual.icon}
                </VisualIcon>
                <VisualTitle>{features[activeFeature].visual.title}</VisualTitle>
                <VisualDescription>
                  {features[activeFeature].visual.description}
                </VisualDescription>
                <VisualStats>
                  {features[activeFeature].visual.stats.map((stat, statIndex) => (
                    <Stat key={statIndex}>
                      <StatNumber>{stat.number}</StatNumber>
                      <StatLabel>{stat.label}</StatLabel>
                    </Stat>
                  ))}
                </VisualStats>
              </VisualCard>
            </AnimatePresence>
          </FeatureVisual>
        </FeaturesContainer>
      </Container>
    </FeaturesSection>
  );
};

export default Features;
