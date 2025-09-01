import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import styled from 'styled-components';
import { 
  HiTruck, HiGlobeAlt, HiCheck, HiArrowDown,
  HiCube, HiLocationMarker, HiCurrencyDollar, 
  HiClock, HiShieldCheck, HiLightningBolt, HiStar,
  HiPaperAirplane, HiCreditCard, HiDocumentText,
  HiUserGroup, HiUsers, HiCog, HiChartPie, HiArrowRight, HiGlobe
} from 'react-icons/hi';

const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%);
  padding: 120px 2rem 2rem;
  position: relative;
  overflow: hidden;
  
  @media (max-width: 768px) {
    min-height: 100vh;
    padding: 80px 1rem 1rem;
    align-items: flex-start;
  }
  
  @media (max-width: 480px) {
    padding: 60px 0.5rem 0.5rem;
  }
`;

const HeroContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  width: 100%;
  
  @media (max-width: 1024px) {
    gap: 3rem;
    padding: 0 1rem;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2rem;
    padding: 0 1rem;
    align-items: center;
    justify-items: center;
  }
  
  @media (max-width: 480px) {
    gap: 1.5rem;
    padding: 0 0.5rem;
  }
`;

const HeroContent = styled.div`
  z-index: 2;
  width: 100%;
  
  @media (max-width: 768px) {
    text-align: center;
    max-width: 100%;
    padding: 0;
  }
`;

const HeroTitle = styled(motion.h1)`
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 1.5rem;
  color: var(--text-primary);
  
  span {
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  @media (max-width: 768px) {
    font-size: clamp(2rem, 6vw, 2.5rem);
    margin-bottom: 1rem;
    line-height: 1.1;
  }
  
  @media (max-width: 480px) {
    font-size: clamp(1.8rem, 7vw, 2.2rem);
    margin-bottom: 0.8rem;
  }
`;

const HeroSubtitle = styled(motion.p)`
  font-size: 1.25rem;
  color: var(--text-secondary);
  margin-bottom: 2rem;
  line-height: 1.6;
  
  @media (max-width: 768px) {
    font-size: 1.1rem;
    margin-bottom: 1.5rem;
    line-height: 1.5;
    max-width: 100%;
  }
  
  @media (max-width: 480px) {
    font-size: 1rem;
    margin-bottom: 1.2rem;
    line-height: 1.4;
  }
`;

const HeroButtons = styled(motion.div)`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    justify-content: center;
    gap: 0.8rem;
    width: 100%;
  }
  
  @media (max-width: 480px) {
    flex-direction: column;
    align-items: center;
    gap: 0.8rem;
    width: 100%;
  }
`;

const PrimaryButton = styled(motion.button)`
  background: var(--primary-color);
  color: white;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  box-shadow: var(--shadow-md);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s;
  }
  
  &:hover::before {
    left: 100%;
  }
  
  &:hover {
    background: var(--primary-light);
    transform: translateY(-3px);
    box-shadow: var(--shadow-lg);
  }
  
  @media (max-width: 768px) {
    padding: 0.9rem 1.8rem;
    font-size: 1rem;
    width: auto;
    min-width: 200px;
  }
  
  @media (max-width: 480px) {
    padding: 0.8rem 1.5rem;
    font-size: 0.95rem;
    width: 100%;
    max-width: 280px;
  }
`;

const SecondaryButton = styled(motion.button)`
  background: transparent;
  color: var(--primary-color);
  padding: 1rem 2rem;
  border: 2px solid var(--primary-color);
  border-radius: 12px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 0;
    height: 100%;
    background: var(--primary-color);
    transition: width 0.3s ease;
    z-index: -1;
  }
  
  &:hover::before {
    width: 100%;
  }
  
  &:hover {
    color: white;
    transform: translateY(-3px);
    box-shadow: var(--shadow-md);
  }
  
  @media (max-width: 768px) {
    padding: 0.9rem 1.8rem;
    font-size: 1rem;
    width: auto;
    min-width: 200px;
  }
  
  @media (max-width: 480px) {
    padding: 0.8rem 1.5rem;
    font-size: 0.95rem;
    width: 100%;
    max-width: 280px;
  }
`;

const HeroVisual = styled.div`
  position: relative;
  z-index: 2;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  
  @media (max-width: 768px) {
    width: 100%;
    justify-content: center;
    align-items: center;
  }
`;

const CarouselContainer = styled.div`
  position: relative;
  width: 400px;
  height: 400px;
  margin: 0 auto;
  
  @media (max-width: 1024px) {
    width: 350px;
    height: 350px;
  }
  
  @media (max-width: 768px) {
    width: 300px;
    height: 300px;
    margin: 0 auto;
  }
  
  @media (max-width: 480px) {
    width: 280px;
    height: 280px;
  }
`;

const CarouselSlide = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  
  &::before {
    content: '';
    position: absolute;
    inset: -20px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--primary-light), var(--accent-color));
    opacity: 0.3;
    z-index: -1;
  }
  
  &::after {
    content: '';
    position: absolute;
    inset: -40px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--secondary-color), var(--accent-color));
    opacity: 0.1;
    z-index: -2;
  }
  
  @media (max-width: 768px) {
    &::before {
      inset: -15px;
    }
    
    &::after {
      inset: -30px;
    }
  }
  
  @media (max-width: 480px) {
    &::before {
      inset: -12px;
    }
    
    &::after {
      inset: -24px;
    }
  }
`;

const CarouselIcon = styled(motion.div)`
  color: white;
  font-size: 8rem;
  
  @media (max-width: 1024px) {
    font-size: 7rem;
  }
  
  @media (max-width: 768px) {
    font-size: 6rem;
  }
  
  @media (max-width: 480px) {
    font-size: 5rem;
  }
`;

const CarouselContent = styled(motion.div)`
  text-align: center;
  color: white;
  z-index: 10;
  padding: 0 1rem;
  
  @media (max-width: 768px) {
    padding: 0 0.5rem;
  }
`;

const CarouselTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  text-shadow: 0 2px 4px rgba(0,0,0,0.3);
  
  @media (max-width: 1024px) {
    font-size: 1.4rem;
  }
  
  @media (max-width: 768px) {
    font-size: 1.2rem;
    margin-bottom: 0.4rem;
  }
  
  @media (max-width: 480px) {
    font-size: 1.1rem;
    margin-bottom: 0.3rem;
  }
`;

const CarouselDescription = styled.p`
  font-size: 0.9rem;
  opacity: 0.9;
  text-shadow: 0 1px 2px rgba(0,0,0,0.3);
  
  @media (max-width: 1024px) {
    font-size: 0.85rem;
  }
  
  @media (max-width: 768px) {
    font-size: 0.8rem;
  }
  
  @media (max-width: 480px) {
    font-size: 0.75rem;
  }
`;

const CarouselControls = styled.div`
  position: absolute;
  bottom: -60px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 1rem;
  z-index: 20;
  
  @media (max-width: 768px) {
    bottom: -50px;
    gap: 0.8rem;
  }
  
  @media (max-width: 480px) {
    bottom: -45px;
    gap: 0.6rem;
  }
`;

const CarouselDot = styled(motion.button)`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: none;
  background: ${props => props.active ? 'var(--primary-color)' : 'var(--border-color)'};
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: var(--primary-color);
    transform: scale(1.2);
  }
  
  @media (max-width: 768px) {
    width: 10px;
    height: 10px;
  }
  
  @media (max-width: 480px) {
    width: 8px;
    height: 8px;
  }
`;

const CarouselArrow = styled(motion.button)`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.9);
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 20;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  
  &:hover {
    background: white;
    transform: translateY(-50%) scale(1.1);
  }
  
  &:first-child {
    left: -60px;
  }
  
  &:last-child {
    right: -60px;
  }
  
  @media (max-width: 1024px) {
    width: 35px;
    height: 35px;
    
    &:first-child {
      left: -50px;
    }
    
    &:last-child {
      right: -50px;
    }
  }
  
  @media (max-width: 768px) {
    width: 35px;
    height: 35px;
    
    &:first-child {
      left: -50px;
    }
    
    &:last-child {
      right: -50px;
    }
  }
  
  @media (max-width: 480px) {
    width: 30px;
    height: 30px;
    
    &:first-child {
      left: -40px;
    }
    
    &:last-child {
      right: -40px;
    }
  }
`;

const FloatingCard = styled(motion.div)`
  position: absolute;
  background: white;
  padding: 1.5rem;
  border-radius: 16px;
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--border-color);
  backdrop-filter: blur(10px);
  
  &:nth-child(1) {
    top: 10%;
    left: 10%;
    transform: rotate(-5deg);
  }
  
  &:nth-child(2) {
    top: 60%;
    right: 10%;
    transform: rotate(5deg);
  }
  
  &:nth-child(3) {
    bottom: 20%;
    left: 20%;
    transform: rotate(-3deg);
  }
`;

const CardIcon = styled.div`
  width: 50px;
  height: 50px;
  background: var(--primary-color);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  
  svg {
    color: white;
    font-size: 1.5rem;
  }
`;

const CardText = styled.p`
  font-size: 0.875rem;
  color: var(--text-secondary);
`;

const BackgroundElements = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1;
  overflow: hidden;
  
  @media (max-width: 768px) {
    display: none; /* Hide on mobile for performance */
  }
`;

const FloatingShape = styled(motion.div)`
  position: absolute;
  background: var(--bg-tertiary);
  border-radius: 50%;
  opacity: 0.1;
  
  &:nth-child(1) {
    width: 200px;
    height: 200px;
    top: 10%;
    right: 10%;
  }
  
  &:nth-child(2) {
    width: 150px;
    height: 150px;
    bottom: 20%;
    left: 5%;
  }
  
  &:nth-child(3) {
    width: 100px;
    height: 100px;
    top: 50%;
    left: 5%;
  }
`;

const Particle = styled(motion.div)`
  position: absolute;
  width: 4px;
  height: 4px;
  background: var(--primary-color);
  border-radius: 50%;
  opacity: 0.6;
`;

const ScrollIndicator = styled(motion.div)`
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  color: var(--text-secondary);
  cursor: pointer;
  z-index: 10;
  
  svg {
    font-size: 1.5rem;
    margin-top: 0.5rem;
  }
  
  @media (max-width: 768px) {
    bottom: 1rem;
    
    svg {
      font-size: 1.2rem;
      margin-top: 0.4rem;
    }
  }
  
  @media (max-width: 480px) {
    bottom: 0.8rem;
    
    svg {
      font-size: 1rem;
      margin-top: 0.3rem;
    }
  }
`;

const ScrollText = styled.span`
  font-size: 0.875rem;
  font-weight: 500;
  margin-bottom: 0.5rem;
  
  @media (max-width: 768px) {
    font-size: 0.8rem;
    margin-bottom: 0.4rem;
  }
  
  @media (max-width: 480px) {
    font-size: 0.75rem;
    margin-bottom: 0.3rem;
  }
`;

const AnimatedBackground = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 0;
  overflow: hidden;
  
  @media (max-width: 768px) {
    display: none; /* Hide on mobile for performance */
  }
`;

const GradientOrb = styled(motion.div)`
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  opacity: 0.1;
  
  &:nth-child(1) {
    width: 300px;
    height: 300px;
    background: var(--primary-color);
    top: -150px;
    right: -150px;
  }
  
  &:nth-child(2) {
    width: 400px;
    height: 400px;
    background: var(--secondary-color);
    bottom: -200px;
    left: -200px;
  }
  
  &:nth-child(3) {
    width: 200px;
    height: 200px;
    background: var(--accent-color);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
`;

const BusinessExpansionSection = styled.section`
  padding: 4rem 2rem;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  position: relative;
  overflow: hidden;
`;

const BusinessContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const BusinessHeader = styled.div`
  text-align: center;
  margin-bottom: 2.5rem;
`;

const BusinessTitle = styled(motion.h2)`
  font-size: clamp(2.5rem, 5vw, 3.5rem);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 1.5rem;
  background: linear-gradient(135deg, var(--text-primary) 0%, var(--primary-color) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const BusinessSubtitle = styled(motion.p)`
  font-size: 1.25rem;
  color: var(--text-secondary);
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.7;
`;

const BusinessCards = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
`;

const BusinessCard = styled(motion.div)`
  background: white;
  border-radius: 24px;
  padding: 2rem 1.5rem;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(0, 0, 0, 0.05);
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: ${props => props.color};
    opacity: 0.8;
  }
`;

const CardNumber = styled.div`
  width: 45px;
  height: 45px;
  background: ${props => props.color};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  color: white;
  font-weight: 700;
  font-size: 1.1rem;
  border: 3px solid white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
`;

const CardTitle = styled.h3`
  font-size: 1.4rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.75rem;
`;

const CardDescription = styled.p`
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 1.5rem;
  font-size: 0.95rem;
`;

const CardIllustration = styled.div`
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  
  svg {
    width: 70px;
    height: 70px;
    color: ${props => props.color};
  }
`;

const FloatingIcon = styled(motion.div)`
  position: absolute;
  font-size: 1.5rem;
  color: ${props => props.color};
  opacity: 0.7;
  
  &:nth-child(1) { top: 20%; left: 20%; animation: float 3s ease-in-out infinite; }
  &:nth-child(2) { top: 30%; right: 25%; animation: float 3s ease-in-out infinite 1s; }
  &:nth-child(3) { bottom: 30%; left: 30%; animation: float 3s ease-in-out infinite 2s; }
  &:nth-child(4) { bottom: 20%; right: 20%; animation: float 3s ease-in-out infinite 0.5s; }
  
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-10px) rotate(5deg); }
  }
`;

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentPlatformIndex, setCurrentPlatformIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const rotateX = useTransform(mouseY, [-300, 300], [15, -15]);
  const rotateY = useTransform(mouseX, [-300, 300], [-15, 15]);

  const platforms = React.useMemo(() => [
    "amazon.com",
    "Etsy", 
    "eBay",
    "Walmart",
    "shopify",
    "your businesses"
  ], []);

  const carouselData = [
    {
      icon: <HiTruck />,
      title: "Smart Logistics",
      description: "AI-powered route optimization",
      gradient: "linear-gradient(135deg, var(--primary-color), var(--secondary-color))"
    },
    {
      icon: <HiGlobeAlt />,
      title: "Global Network",
      description: "200+ countries coverage",
      gradient: "linear-gradient(135deg, var(--secondary-color), var(--accent-color))"
    },
    {
      icon: <HiShieldCheck />,
      title: "Secure Shipping",
      description: "100% insured delivery",
      gradient: "linear-gradient(135deg, var(--accent-color), var(--primary-color))"
    },
    {
      icon: <HiLightningBolt />,
      title: "Fast Delivery",
      description: "Same day pickup service",
      gradient: "linear-gradient(135deg, var(--primary-light), var(--secondary-color))"
    },
    {
      icon: <HiStar />,
      title: "Premium Service",
      description: "VIP customer support",
      gradient: "linear-gradient(135deg, var(--secondary-color), var(--primary-color))"
    }
  ];

  useEffect(() => {
    // Auto-advance carousel
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselData.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [carouselData.length]);

  useEffect(() => {
    // Typewriter effect for platforms
    if (isTyping) {
      const currentPlatform = platforms[currentPlatformIndex];
      const currentLength = displayText.length;
      
      if (currentLength < currentPlatform.length) {
        const timer = setTimeout(() => {
          setDisplayText(currentPlatform.substring(0, currentLength + 1));
        }, 100);
        return () => clearTimeout(timer);
      } else {
        // Finished typing, wait then start deleting
        const timer = setTimeout(() => {
          setIsTyping(false);
        }, 2000);
        return () => clearTimeout(timer);
      }
    } else {
      // Delete effect
      if (displayText.length > 0) {
        const timer = setTimeout(() => {
          setDisplayText(prev => prev.substring(0, prev.length - 1));
        }, 50);
        return () => clearTimeout(timer);
      } else {
        // Finished deleting, move to next platform
        setCurrentPlatformIndex(prev => (prev + 1) % platforms.length);
        setIsTyping(true);
      }
    }
  }, [isTyping, currentPlatformIndex, displayText, platforms]);

  // Initialize the first platform text
  useEffect(() => {
    // Start the typewriter effect after a small delay
    const timer = setTimeout(() => {
      setDisplayText('');
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Mouse move effect for 3D rotation
    const handleMouseMove = (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      mouseX.set(e.clientX - rect.left - centerX);
      mouseY.set(e.clientY - rect.top - centerY);
    };

    const heroSection = document.querySelector('#home');
    if (heroSection) {
      heroSection.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      if (heroSection) {
        heroSection.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, [mouseX, mouseY]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselData.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselData.length) % carouselData.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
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
      y: [-10, 10, -10],
      rotate: [-2, 2, -2],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const particleVariants = {
    animate: {
      y: [0, -100],
      opacity: [0.6, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeOut"
      }
    }
  };

  const gradientOrbVariants = {
    animate: {
      scale: [1, 1.2, 1],
      opacity: [0.1, 0.2, 0.1],
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const carouselVariants = {
    enter: {
      opacity: 0,
      scale: 0.8,
      rotateY: 90
    },
    center: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      rotateY: -90,
      transition: {
        duration: 0.4,
        ease: "easeIn"
      }
    }
  };

  const scrollToNext = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  const businessCards = [
    {
      number: 1,
      title: "Smart Cross-Border Solutions",
      description: "Contrary to popular belief, Lorem Ipsum is not simply random text.",
      color: "#8b5cf6",
      icon: <HiGlobeAlt />,
      floatingIcons: [
        <HiTruck key="truck" />,
        <HiLocationMarker key="location" />,
        <HiCurrencyDollar key="currency" />,
        <HiClock key="clock" />
      ]
    },
    {
      number: 2,
      title: "Global Network Access",
      description: "Contrary to popular belief, Lorem Ipsum is not simply random text.",
      color: "#f59e0b",
      icon: <HiUserGroup />,
      floatingIcons: [
        <HiGlobe key="globe" />,
        <HiUsers key="users" />,
        <HiStar key="star" />,
        <HiPaperAirplane key="airplane" />
      ]
    },
    {
      number: 3,
      title: "Seamless Integration",
      description: "Contrary to popular belief, Lorem Ipsum is not simply random text.",
      color: "#ef4444",
      icon: <HiCog />,
      floatingIcons: [
        <HiCreditCard key="card" />,
        <HiDocumentText key="document" />,
        <HiChartPie key="chart" />,
        <HiArrowRight key="arrow" />
      ]
    }
  ];

  const businessCardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const businessContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <>
      <HeroSection id="home">
        <AnimatedBackground>
          <GradientOrb
            variants={gradientOrbVariants}
            animate="animate"
          />
          <GradientOrb
            variants={gradientOrbVariants}
            animate="animate"
            style={{ animationDelay: '2s' }}
          />
          <GradientOrb
            variants={gradientOrbVariants}
            animate="animate"
            style={{ animationDelay: '4s' }}
          />
        </AnimatedBackground>
        
        <BackgroundElements>
          {Array.from({ length: 20 }, (_, i) => (
            <Particle
              key={i}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 3 + 2}px`,
                height: `${Math.random() * 3 + 2}px`
              }}
              variants={particleVariants}
              animate="animate"
              transition={{ delay: Math.random() * 4 }}
            />
          ))}
          
          <FloatingShape
            variants={floatVariants}
            animate="animate"
          />
          <FloatingShape
            variants={floatVariants}
            animate="animate"
            style={{ animationDelay: '1s' }}
          />
          <FloatingShape
            variants={floatVariants}
            animate="animate"
            style={{ animationDelay: '2s' }}
          />
        </BackgroundElements>
        
        <HeroContainer>
          <HeroContent>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <HeroTitle variants={itemVariants}>
                International Shipping for
                <br />
                <motion.span
                  key={currentPlatformIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  style={{ 
                    color: 'var(--primary-color)',
                    fontWeight: 'bold'
                  }}
                >
                  {displayText}
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    style={{ 
                      color: 'var(--primary-color)',
                      marginLeft: '2px'
                    }}
                  >
                    |
                  </motion.span>
                </motion.span>
              </HeroTitle>
         
              <HeroButtons variants={itemVariants}>
                <PrimaryButton
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Start Shipping Today
                </PrimaryButton>
                <SecondaryButton
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Watch Demo
                </SecondaryButton>
              </HeroButtons>
            </motion.div>
          </HeroContent>
          
          <HeroVisual
            style={{
              transformStyle: 'preserve-3d',
              perspective: 1000
            }}
          >
            <CarouselContainer>
              <AnimatePresence mode="wait">
                <CarouselSlide
                  key={currentSlide}
                  variants={carouselVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  style={{
                    background: carouselData[currentSlide].gradient,
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d'
                  }}
                >
                  <CarouselContent>
                    <CarouselIcon
                      animate={{ 
                        y: [0, -10, 0],
                        rotate: [0, 5, 0]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      {carouselData[currentSlide].icon}
                    </CarouselIcon>
                    <CarouselTitle>{carouselData[currentSlide].title}</CarouselTitle>
                    <CarouselDescription>{carouselData[currentSlide].description}</CarouselDescription>
                  </CarouselContent>
                </CarouselSlide>
              </AnimatePresence>
              
              <CarouselArrow
                onClick={prevSlide}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                ←
              </CarouselArrow>
              
              <CarouselArrow
                onClick={nextSlide}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                →
              </CarouselArrow>
            </CarouselContainer>
            
            <CarouselControls>
              {carouselData.map((_, index) => (
                <CarouselDot
                  key={index}
                  active={index === currentSlide}
                  onClick={() => goToSlide(index)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </CarouselControls>
            
            {/* <FloatingCard
              initial={{ opacity: 0, x: -50, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              variants={floatVariants}
              whileHover={{ scale: 1.1, rotate: 0 }}
            >
              <CardIcon>
                <HiGlobeAlt />
              </CardIcon>
              <CardTitle>Global Reach</CardTitle>
              <CardText>Ship to 200+ countries</CardText>
            </FloatingCard>
            
            <FloatingCard
              initial={{ opacity: 0, x: 50, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              variants={floatVariants}
              style={{ animationDelay: '1s' }}
              whileHover={{ scale: 1.1, rotate: 0 }}
            >
              <CardIcon>
                <HiCheck />
              </CardIcon>
              <CardTitle>Secure Shipping</CardTitle>
              <CardText>100% insured delivery</CardText>
            </FloatingCard>
            
            <FloatingCard
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ scale: 1.1, rotate: 0 }}
            >
              <CardIcon>
                <HiClock />
              </CardIcon>
              <CardTitle>Fast Delivery</CardTitle>
              <CardText>Same day pickup</CardTitle>
            </FloatingCard> */}
          </HeroVisual>
        </HeroContainer>
        
        <ScrollIndicator
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          onClick={scrollToNext}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ScrollText>Scroll to explore</ScrollText>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <HiArrowDown />
          </motion.div>
        </ScrollIndicator>
      </HeroSection>

      <BusinessExpansionSection>
        <BusinessContainer>
          <BusinessHeader>
            <BusinessTitle
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              Expand your business worldwide
            </BusinessTitle>
            <BusinessSubtitle
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              effortlessly with Freight Byte's smart cross-border shipping solutions. Whether you're a startup, growing e-commerce store, or a large corporation, we make international shipping simple, fast, and reliable.
            </BusinessSubtitle>
          </BusinessHeader>

          <motion.div
            variants={businessContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <BusinessCards>
              {businessCards.map((card, index) => (
                <BusinessCard
                  key={index}
                  variants={businessCardVariants}
                  color={card.color}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <CardNumber color={card.color}>{card.number}</CardNumber>
                  <CardTitle>{card.title}</CardTitle>
                  <CardDescription>{card.description}</CardDescription>
                  <CardIllustration color={card.color}>
                    {card.icon}
                    {card.floatingIcons.map((icon, iconIndex) => (
                      <FloatingIcon
                        key={iconIndex}
                        color={card.color}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 0.7, scale: 1 }}
                        transition={{ delay: index * 0.2 + iconIndex * 0.1 }}
                      >
                        {icon}
                      </FloatingIcon>
                    ))}
                  </CardIllustration>
                </BusinessCard>
              ))}
            </BusinessCards>
          </motion.div>
        </BusinessContainer>
      </BusinessExpansionSection>
    </>
  );
};

export default Hero;
