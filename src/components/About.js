import React from 'react';
import { motion } from 'framer-motion';
import styled from 'styled-components';
import { HiUsers, HiGlobe, HiTruck, HiStar } from 'react-icons/hi';

const AboutSection = styled.section`
  padding: 6rem 2rem;
  background: var(--bg-secondary);
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const AboutContent = styled.div``;

const AboutTitle = styled(motion.h2)`
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 1.5rem;
`;

const AboutSubtitle = styled(motion.p)`
  font-size: 1.25rem;
  color: var(--text-secondary);
  margin-bottom: 2rem;
  line-height: 1.6;
`;

const AboutDescription = styled(motion.p)`
  color: var(--text-secondary);
  line-height: 1.8;
  margin-bottom: 2rem;
`;

const AboutFeatures = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const AboutFeature = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  
  svg {
    color: var(--primary-color);
    font-size: 1.25rem;
    flex-shrink: 0;
  }
  
  span {
    color: var(--text-secondary);
    font-weight: 500;
  }
`;

const StatsGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
  margin-top: 3rem;
`;

const StatCard = styled(motion.div)`
  background: white;
  padding: 2rem;
  border-radius: 16px;
  text-align: center;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border-color);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-lg);
  }
`;

const StatIcon = styled.div`
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  
  svg {
    color: white;
    font-size: 1.5rem;
  }
`;

const StatNumber = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--primary-color);
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  color: var(--text-secondary);
  font-weight: 500;
`;

const AboutVisual = styled.div`
  position: relative;
  height: 500px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  @media (max-width: 768px) {
    height: 300px;
  }
`;

const MainVisual = styled(motion.div)`
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  width: 400px;
  height: 400px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  
  @media (max-width: 768px) {
    width: 300px;
    height: 300px;
  }
  
  &::before {
    content: '';
    position: absolute;
    inset: -30px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--primary-light), var(--accent-color));
    opacity: 0.2;
    z-index: -1;
  }
`;

const VisualContent = styled.div`
  text-align: center;
  color: white;
`;

const VisualTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
`;

const VisualSubtitle = styled.p`
  font-size: 1rem;
  opacity: 0.9;
`;

const FloatingElement = styled(motion.div)`
  position: absolute;
  background: white;
  padding: 1rem;
  border-radius: 12px;
  box-shadow: var(--shadow-md);
  border: 1px solid var(--border-color);
  
  &:nth-child(1) {
    top: 10%;
    left: 5%;
    transform: rotate(-10deg);
  }
  
  &:nth-child(2) {
    top: 60%;
    right: 5%;
    transform: rotate(10deg);
  }
  
  &:nth-child(3) {
    bottom: 20%;
    left: 10%;
    transform: rotate(-5deg);
  }
`;

const ElementIcon = styled.div`
  width: 40px;
  height: 40px;
  background: var(--primary-color);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 0.5rem;
  
  svg {
    color: white;
    font-size: 1.25rem;
  }
`;

const ElementText = styled.div`
  font-size: 0.875rem;
  color: var(--text-primary);
  font-weight: 500;
`;

const About = () => {
  const stats = [
    {
      icon: <HiUsers />,
      number: "10K+",
      label: "Happy Clients"
    },
    {
      icon: <HiGlobe />,
      number: "200+",
      label: "Countries Served"
    },
    {
      icon: <HiTruck />,
      number: "50K+",
      label: "Shipments Delivered"
    },
    {
      icon: <HiStar />,
      number: "4.9",
      label: "Customer Rating"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const floatVariants = {
    animate: {
      y: [-15, 15, -15],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <AboutSection id="about">
      <Container>
        <AboutGrid>
          <AboutContent>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <AboutTitle variants={itemVariants}>
                Revolutionizing Logistics Since 2020
              </AboutTitle>
              <AboutSubtitle variants={itemVariants}>
                Freight Byte is a technology-driven logistics company that's transforming 
                the way businesses handle their shipping and freight operations.
              </AboutSubtitle>
              <AboutDescription variants={itemVariants}>
                We combine cutting-edge technology with decades of logistics expertise to 
                provide seamless, efficient, and cost-effective shipping solutions. Our 
                platform integrates advanced AI, real-time tracking, and comprehensive 
                analytics to optimize every aspect of your supply chain.
              </AboutDescription>
              
              <AboutFeatures variants={itemVariants}>
                <AboutFeature>
                  <HiTruck />
                  <span>Advanced route optimization and real-time tracking</span>
                </AboutFeature>
                <AboutFeature>
                  <HiGlobe />
                  <span>Global network with 500+ logistics partners</span>
                </AboutFeature>
                <AboutFeature>
                  <HiStar />
                  <span>99.9% customer satisfaction rate</span>
                </AboutFeature>
                <AboutFeature>
                  <HiUsers />
                  <span>Dedicated support team available 24/7</span>
                </AboutFeature>
              </AboutFeatures>

              <StatsGrid variants={itemVariants}>
                {stats.map((stat, index) => (
                  <StatCard
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <StatIcon>
                      {stat.icon}
                    </StatIcon>
                    <StatNumber>{stat.number}</StatNumber>
                    <StatLabel>{stat.label}</StatLabel>
                  </StatCard>
                ))}
              </StatsGrid>
            </motion.div>
          </AboutContent>

          <AboutVisual>
            <MainVisual
              initial={{ scale: 0, rotate: 180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <VisualContent>
                <VisualTitle>Freight Byte</VisualTitle>
                <VisualSubtitle>Smart Logistics Solutions</VisualSubtitle>
              </VisualContent>
            </MainVisual>

            <FloatingElement
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              variants={floatVariants}
              animate="animate"
            >
              <ElementIcon>
                <HiTruck />
              </ElementIcon>
              <ElementText>Fast Delivery</ElementText>
            </FloatingElement>

            <FloatingElement
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.6 }}
              variants={floatVariants}
              animate="animate"
              style={{ animationDelay: '1s' }}
            >
              <ElementIcon>
                <HiGlobe />
              </ElementIcon>
              <ElementText>Global Reach</ElementText>
            </FloatingElement>

            <FloatingElement
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.9, duration: 0.6 }}
              variants={floatVariants}
              animate="animate"
              style={{ animationDelay: '2s' }}
            >
              <ElementIcon>
                <HiStar />
              </ElementIcon>
              <ElementText>Premium Service</ElementText>
            </FloatingElement>
          </AboutVisual>
        </AboutGrid>
      </Container>
    </AboutSection>
  );
};

export default About;
