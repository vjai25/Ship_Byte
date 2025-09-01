import React from 'react';
import { motion } from 'framer-motion';
import styled from 'styled-components';
import { 
  HiCheck,
  HiArrowRight,
  HiCog,
  HiPrinter,
  HiClipboardList,
  HiCalculator,
  HiGlobeAlt,
  HiLocationMarker,
  HiShoppingCart,
  HiShoppingBag,
  HiDocumentText,
  HiTrendingUp,
  HiLink,
  HiTruck
} from 'react-icons/hi';

const ServicesSection = styled.section`
  padding: 6rem 2rem;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  position: relative;
  overflow: hidden;
`;

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;

const ServicesContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  margin-top: 2rem;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 3rem;
    text-align: center;
  }
`;

const LeftContent = styled.div`
  z-index: 2;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: -20px;
    left: -20px;
    width: 100px;
    height: 100px;
    background: linear-gradient(135deg, #3b82f6, #8b82f6);
    border-radius: 50%;
    opacity: 0.1;
    z-index: -1;
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: -30px;
    right: -30px;
    width: 80px;
    height: 80px;
    background: linear-gradient(135deg, #8b5cf6, #f59e0b);
    border-radius: 50%;
    opacity: 0.1;
    z-index: -1;
  }
`;

const MainTitle = styled(motion.div)`
  position: relative;
  margin-bottom: 1rem;
  
  .title-line {
    font-size: clamp(2rem, 3.5vw, 2.8rem);
    font-weight: 700;
    color: #1f2937;
    line-height: 1.2;
    margin-bottom: 0.5rem;
    
    &:nth-child(2) {
      font-size: clamp(1.7rem, 3vw, 2.1rem);
      font-weight: 700;
      background: linear-gradient(135deg, #3b82f6, #8b5cf6);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
  }
  
  .highlight-box {
    position: absolute;
    top: 34%;
    right: -20px;
    transform: translateY(-50%);
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: 0.9rem;
    font-weight: 600;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  }
`;

const Description = styled(motion.div)`
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.7));
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 3rem;
  position: relative;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  
  &::before {
    content: '💡';
    position: absolute;
    top: -15px;
    left: 20px;
    font-size: 2rem;
    background: white;
    border-radius: 50%;
    padding: 0.5rem;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  }
  
  .description-text {
    font-size: 1.25rem;
    color: #4b5563;
    line-height: 1.6;
    margin: 0;
    font-weight: 500;
  }
`;

const VisualCard = styled(motion.div)`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(0, 0, 0, 0.05);
  max-width: 350px;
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

const FloatingElement = styled(motion.div)`
  position: absolute;
  background: white;
  border-radius: 12px;
  padding: 1rem;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(0, 0, 0, 0.05);
  font-size: 0.9rem;
  color: var(--text-secondary);
  max-width: 200px;
  
  &:nth-child(1) { top: 10%; right: 10%; }
  &:nth-child(2) { top: 20%; left: 5%; }
  &:nth-child(3) { bottom: 20%; right: 5%; }
  &:nth-child(4) { bottom: 10%; left: 10%; }
  
  @media (max-width: 768px) {
    &:nth-child(1) { top: 5%; right: 5%; }
    &:nth-child(2) { top: 15%; left: 2%; }
    &:nth-child(3) { bottom: 15%; right: 2%; }
    &:nth-child(4) { bottom: 5%; left: 5%; }
  }
`;

const FloatingIcon = styled.div`
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 0.5rem;
  
  svg {
    color: white;
    font-size: 1.2rem;
  }
`;

const CalculatorVisual = styled.div`
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  border-radius: 20px;
  padding: 2rem;
  color: white;
  text-align: center;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
    animation: rotate 20s linear infinite;
  }
  
  @keyframes rotate {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;

const CalculatorIcon = styled.div`
  width: 80px;
  height: 80px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  
  svg {
    font-size: 2.5rem;
    color: white;
  }
`;

const CalculatorTitle = styled.h4`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
`;

const CalculatorSubtitle = styled.p`
  opacity: 0.9;
  font-size: 1rem;
`;

const TrackingVisual = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  position: relative;
`;

const TrackingMap = styled.div`
  width: 100%;
  height: 200px;
  background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
  border-radius: 12px;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      radial-gradient(circle at 30% 30%, #3b82f6 0%, transparent 50%),
      radial-gradient(circle at 70% 70%, #8b5cf6 0%, transparent 50%);
    opacity: 0.3;
  }
`;

const TrackingDot = styled(motion.div)`
  position: absolute;
  width: 12px;
  height: 12px;
  background: #10b981;
  border-radius: 50%;
  border: 3px solid white;
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.3);
  
  &:nth-child(1) { top: 20%; left: 25%; }
  &:nth-child(2) { top: 60%; left: 70%; }
  &:nth-child(3) { top: 40%; left: 50%; }
`;

const IntegrationVisual = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  max-width: 300px;
`;

const PlatformCard = styled(motion.div)`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(0, 0, 0, 0.05);
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
  }
`;

const PlatformIcon = styled.div`
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  
  svg {
    color: white;
    font-size: 1.5rem;
  }
`;

const PlatformName = styled.h5`
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
`;

const PlatformStatus = styled.p`
  font-size: 0.875rem;
  color: #10b981;
  font-weight: 500;
`;

const CustomsVisual = styled.div`
  background: linear-gradient(135deg, #fef3c7, #fde68a);
  border-radius: 20px;
  padding: 2rem;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(245, 158, 11, 0.1) 0%, transparent 70%);
    animation: rotate 25s linear infinite reverse;
  }
`;

const CustomsIcon = styled.div`
  width: 80px;
  height: 80px;
  background: #f59e0b;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  
  svg {
    font-size: 2.5rem;
    color: white;
  }
`;

const CustomsTitle = styled.h4`
  font-size: 1.5rem;
  font-weight: 600;
  color: #92400e;
  margin-bottom: 0.5rem;
  text-align: center;
`;

const CustomsSubtitle = styled.p`
  color: #92400e;
  opacity: 0.8;
  text-align: center;
  font-size: 1rem;
`;

const ScalableVisual = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  text-align: center;
`;

const GrowthChart = styled.div`
  width: 100%;
  height: 150px;
  background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
  border-radius: 12px;
  position: relative;
  margin-bottom: 1rem;
  
  &::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 60%;
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    border-radius: 12px 12px 0 0;
    clip-path: polygon(0 100%, 20% 80%, 40% 90%, 60% 70%, 80% 85%, 100% 60%, 100% 100%);
  }
`;

const GrowthStats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
`;

const GrowthStat = styled.div`
  text-align: center;
`;

const GrowthNumber = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary-color);
  margin-bottom: 0.25rem;
`;

const GrowthLabel = styled.div`
  font-size: 0.875rem;
  color: var(--text-secondary);
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.5rem;
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: -5px;
    left: 0;
    right: 0;
    height: 29px;
    background: linear-gradient(90deg, #3b82f6 0%, #8b5cf6 50%, #f59e0b 100%);
    border-radius: 15px;
    width: 100%;
    z-index: -1;
  }
`;

const ServiceFeatureItem = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  background: linear-gradient(135deg, rgba(248, 250, 252, 0.8), rgba(241, 245, 249, 0.6));
  border-radius: 12px;
  border: 1px solid rgba(226, 232, 240, 0.5);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: -1;
  }
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
    
    &::before {
      opacity: 0.05;
    }
    
    .feature-icon {
      transform: scale(1.05) rotate(3deg);
    }
  }
  
  .feature-icon {
    width: 32px;
    height: 32px;
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 0.9rem;
    transition: all 0.3s ease;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
  }
  
  .feature-content {
    flex: 1;
    
    h4 {
      font-size: 1rem;
      font-weight: 600;
      color: #1f2937;
      margin-bottom: 0;
    }
    
    p {
      color: #4b5563;
      font-size: 0.9rem;
      line-height: 1.4;
      margin: 0;
    }
  }
`;

const CTAButton = styled(motion.button)`
  background: #3b82f6;
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  margin-top: 1.5rem;
  
  &:hover {
    background: #2563eb;
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }
`;





const RightContent = styled.div`
  position: relative;
  height: 600px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  @media (max-width: 1024px) {
    height: 400px;
  }
`;

const LaptopContainer = styled(motion.div)`
  position: relative;
  width: 100%;
  max-width: 500px;
  height: 400px;
`;

const Laptop = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 400px;
  height: 280px;
  background: #1f2937;
  border-radius: 12px 12px 0 0;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  
  &::before {
    content: '';
    position: absolute;
    bottom: -20px;
    left: 50%;
    transform: translateX(-50%);
    width: 500px;
    height: 20px;
    background: #374151;
    border-radius: 0 0 8px 8px;
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: -30px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 10px;
    background: #6b7280;
    border-radius: 5px;
  }
`;

const LaptopScreen = styled.div`
  position: absolute;
  top: 8px;
  left: 8px;
  right: 8px;
  bottom: 8px;
  background: linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%);
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  padding: 1rem;
`;

const DashboardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
`;

const GearIcon = styled(motion.div)`
  width: 40px;
  height: 40px;
  background: #3b82f6;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
`;

const ShippingLabel = styled(motion.div)`
  background: white;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  font-size: 0.7rem;
  line-height: 1.4;
  
  .label-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
  }
  
  .brand-logo {
    font-weight: bold;
    color: var(--primary-color);
  }
  
  .cod-amount {
    background: var(--secondary-color);
    color: white;
    padding: 0.2rem 0.5rem;
    border-radius: 4px;
    font-weight: bold;
  }
  
  .barcode {
    background: #f3f4f6;
    padding: 0.3rem;
    border-radius: 4px;
    font-family: monospace;
    margin: 0.5rem 0;
  }
  
  .item-details {
    border-top: 1px solid #e5e7eb;
    padding-top: 0.5rem;
    margin-top: 0.5rem;
  }
`;

const DashboardCards = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const DashboardCard = styled(motion.div)`
  background: white;
  border-radius: 6px;
  padding: 0.5rem;
  text-align: center;
  font-size: 0.6rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  
  .card-icon {
    width: 20px;
    height: 20px;
    background: var(--primary-color);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    margin: 0 auto 0.3rem;
    font-size: 0.8rem;
  }
`;

const DashboardList = styled.div`
  background: white;
  border-radius: 6px;
  padding: 0.5rem;
  font-size: 0.6rem;
  
  .list-header {
    font-weight: bold;
    margin-bottom: 0.5rem;
    color: var(--text-primary);
  }
  
  .list-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.3rem 0;
    border-bottom: 1px solid #f3f4f6;
    
    &:last-child {
      border-bottom: none;
    }
  }
`;

const FloatingElements = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 1;
`;

const FloatingCard = styled(motion.div)`
  position: absolute;
  background: white;
  border-radius: 12px;
  padding: 1rem;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  font-size: 0.8rem;
  max-width: 200px;
  
  &:nth-child(1) {
    top: 10%;
    left: 10%;
  }
  
  &:nth-child(2) {
    top: 20%;
    right: 15%;
  }
  
  &:nth-child(3) {
    bottom: 20%;
    left: 15%;
  }
`;

const Services = () => {
  const features = [
    {
      title: "Tech-Enabled Logistics Automation"
    },
    {
      title: "Easy Global Shipping—Get Started Today"
    },
    {
      title: "Trusted Cross-Border Shipping Solutions"
    },
    {
      title: "Fast, Affordable, and Transparent Delivery"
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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const laptopVariants = {
    hidden: { opacity: 0, scale: 0.8, rotateY: -15 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 1.2,
        ease: "easeOut"
      }
    }
  };

  const floatingVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <>
      <ServicesSection id="services">
        <Container>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <ServicesContent>
              <LeftContent>
                                                  <MainTitle variants={itemVariants}>
                   <div className="title-line">Supercharge your international logistics</div>
                   <div className="title-line"> reduce shipping times, and delight your global customers with Shyp Byte</div>
                   <div className="highlight-box">AI-Powered</div>
                 </MainTitle>
                
                 <FeaturesGrid variants={itemVariants}>
                   {features.map((feature, index) => (
                     <ServiceFeatureItem
                       key={index}
                       variants={itemVariants}
                       whileHover={{ y: -5 }}
                       transition={{ duration: 0.3 }}
                     >
                       <div className="feature-icon">
                         <HiCheck />
                       </div>
                                              <div className="feature-content">
                          <h4>{feature.title}</h4>
                        </div>
                     </ServiceFeatureItem>
                   ))}
                 </FeaturesGrid>
               
                <CTAButton
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Get Started <HiArrowRight />
                </CTAButton>
              </LeftContent>
              
              <RightContent>
                <LaptopContainer variants={laptopVariants}>
                  <Laptop>
                    <LaptopScreen>
                      <DashboardHeader>
                        <GearIcon
                          animate={{ rotate: 360 }}
                          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        >
                          <HiCog />
                        </GearIcon>
                      </DashboardHeader>
                      
                      <ShippingLabel
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                      >
                        <div className="label-header">
                          <span className="brand-logo">Your Brand Logo</span>
                          <span className="cod-amount">COD ₹1350</span>
                        </div>
                        <div><strong>Deliver To:</strong> [Address Details]</div>
                        <div className="barcode">AWB: 143263813003738</div>
                        <div className="item-details">
                          <strong>Item:</strong> Navy Blue T-shirt<br/>
                          <strong>SKU:</strong> TSH-001 | <strong>Qty:</strong> 1<br/>
                          <strong>Amount:</strong> ₹1350
                        </div>
                        <div style={{ fontSize: '0.6rem', color: '#6b7280', marginTop: '0.5rem' }}>
                          Powered by Ship Byte
                        </div>
                      </ShippingLabel>
                      
                      <DashboardCards>
                        <DashboardCard
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.7, duration: 0.6 }}
                        >
                          <div className="card-icon">
                            <HiPrinter />
                          </div>
                          <div>Print Labels</div>
                        </DashboardCard>
                        <DashboardCard
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.8, duration: 0.6 }}
                        >
                          <div className="card-icon">
                            <HiClipboardList />
                          </div>
                          <div>Create Order</div>
                        </DashboardCard>
                      </DashboardCards>
                      
                      <DashboardList
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9, duration: 0.6 }}
                      >
                        <div className="list-header">Upcoming Pickups</div>
                        <div className="list-item">
                          <span>📦</span>
                          <span>Jan 30th, 2024</span>
                        </div>
                        <div className="list-item">
                          <span>🚚</span>
                          <span>Jan 31st, 2024</span>
                        </div>
                      </DashboardList>
                    </LaptopScreen>
                  </Laptop>
                </LaptopContainer>
                
                <FloatingElements>
                  <FloatingCard
                    variants={floatingVariants}
                    animate={{ y: [-10, 10, -10] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>📊 Analytics</div>
                    <div style={{ fontSize: '0.7rem', color: '#6b7280' }}>Real-time insights</div>
                  </FloatingCard>
                  
                  <FloatingCard
                    variants={floatingVariants}
                    animate={{ y: [10, -10, 10] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  >
                    <div style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>🚀 Automation</div>
                    <div style={{ fontSize: '0.7rem', color: '#6b7280' }}>Smart workflows</div>
                  </FloatingCard>
                  
                  <FloatingCard
                    variants={floatingVariants}
                    animate={{ y: [-5, 15, -5] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                  >
                    <div style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>📦 Tracking</div>
                    <div style={{ fontSize: '0.7rem', color: '#6b7280' }}>Live updates</div>
                  </FloatingCard>
                </FloatingElements>
              </RightContent>
            </ServicesContent>
          </motion.div>
        </Container>
      </ServicesSection>
    </>
  );
};

export default Services;
