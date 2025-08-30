import React from 'react';
import { motion } from 'framer-motion';
import styled from 'styled-components';
import { 
  HiTruck, 
  HiGlobe, 
  HiShieldCheck, 
  HiLightningBolt,
  HiCube,
  HiChartBar,
  HiCog,
  HiDocumentText
} from 'react-icons/hi';

const ServicesSection = styled.section`
  padding: 6rem 2rem;
  background: var(--bg-secondary);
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

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`;

const ServiceCard = styled(motion.div)`
  background: white;
  padding: 2.5rem 2rem;
  border-radius: 20px;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border-color);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
    transform: scaleX(0);
    transition: transform 0.3s ease;
  }
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-xl);
    
    &::before {
      transform: scaleX(1);
    }
  }
`;

const ServiceIcon = styled.div`
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, var(--primary-color), var(--primary-light));
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  
  svg {
    color: white;
    font-size: 2rem;
  }
`;

const ServiceTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 1rem;
`;

const ServiceDescription = styled.p`
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const ServiceFeatures = styled.ul`
  list-style: none;
  padding: 0;
`;

const ServiceFeature = styled.li`
  color: var(--text-light);
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &::before {
    content: '✓';
    color: var(--secondary-color);
    font-weight: bold;
  }
`;

const Services = () => {
  const services = [
    {
      icon: <HiTruck />,
      title: "Express Shipping",
      description: "Fast and reliable shipping solutions for time-sensitive deliveries across the globe.",
      features: ["Same day pickup", "Real-time tracking", "Priority handling", "Express delivery"]
    },
    {
      icon: <HiGlobe />,
      title: "International Freight",
      description: "Comprehensive international shipping services with customs clearance and documentation.",
      features: ["Global coverage", "Customs clearance", "Documentation support", "Multi-modal transport"]
    },
    {
      icon: <HiCube />,
      title: "Warehouse Solutions",
      description: "Secure storage and inventory management for your goods with advanced tracking systems.",
      features: ["Secure storage", "Inventory management", "24/7 monitoring", "Climate control"]
    },
    {
      icon: <HiShieldCheck />,
      title: "Cargo Insurance",
      description: "Complete protection for your shipments with comprehensive insurance coverage.",
      features: ["Full coverage", "Quick claims", "Risk assessment", "Peace of mind"]
    },
    {
      icon: <HiChartBar />,
      title: "Supply Chain Analytics",
      description: "Data-driven insights to optimize your logistics operations and reduce costs.",
      features: ["Performance metrics", "Cost analysis", "Route optimization", "Predictive analytics"]
    },
    {
      icon: <HiCog />,
      title: "Custom Solutions",
      description: "Tailored logistics solutions designed specifically for your business requirements.",
      features: ["Custom packaging", "Special handling", "Dedicated support", "Flexible scheduling"]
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

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <ServicesSection id="services">
      <Container>
        <SectionHeader>
          <SectionTitle
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Our Services
          </SectionTitle>
          <SectionSubtitle
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Comprehensive logistics solutions designed to streamline your shipping operations 
            and deliver exceptional results for your business.
          </SectionSubtitle>
        </SectionHeader>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <ServicesGrid>
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                variants={cardVariants}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <ServiceIcon>
                  {service.icon}
                </ServiceIcon>
                <ServiceTitle>{service.title}</ServiceTitle>
                <ServiceDescription>{service.description}</ServiceDescription>
                <ServiceFeatures>
                  {service.features.map((feature, featureIndex) => (
                    <ServiceFeature key={featureIndex}>
                      {feature}
                    </ServiceFeature>
                  ))}
                </ServiceFeatures>
              </ServiceCard>
            ))}
          </ServicesGrid>
        </motion.div>
      </Container>
    </ServicesSection>
  );
};

export default Services;
