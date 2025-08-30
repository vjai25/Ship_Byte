import React from 'react';
import { motion } from 'framer-motion';
import styled from 'styled-components';
import { 
  HiTruck, 
  HiMail, 
  HiPhone, 
  HiLocationMarker,
  HiGlobe,
  HiShieldCheck,
  HiLightningBolt
} from 'react-icons/hi';

const FooterContainer = styled.footer`
  background: var(--text-primary);
  color: white;
  padding: 4rem 2rem 2rem;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const FooterTop = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 3rem;
  margin-bottom: 3rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }
`;

const CompanyInfo = styled.div``;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary-color);
  margin-bottom: 1rem;
  
  svg {
    font-size: 2rem;
  }
`;

const CompanyDescription = styled.p`
  color: #9ca3af;
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  
  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const SocialLink = styled(motion.a)`
  width: 40px;
  height: 40px;
  background: var(--primary-color);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  transition: all 0.3s ease;
  
  &:hover {
    background: var(--primary-light);
    transform: translateY(-3px);
  }
`;

const FooterSection = styled.div``;

const FooterTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  color: white;
`;

const FooterLinks = styled.ul`
  list-style: none;
  padding: 0;
`;

const FooterLink = styled(motion.li)`
  margin-bottom: 0.75rem;
  
  a {
    color: #9ca3af;
    transition: color 0.3s ease;
    
    &:hover {
      color: var(--primary-color);
    }
  }
`;

const FooterBottom = styled.div`
  border-top: 1px solid #374151;
  padding-top: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
`;

const Copyright = styled.p`
  color: #9ca3af;
`;

const FooterBottomLinks = styled.div`
  display: flex;
  gap: 2rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
  }
  
  a {
    color: #9ca3af;
    transition: color 0.3s ease;
    
    &:hover {
      color: var(--primary-color);
    }
  }
`;

const NewsletterSection = styled.div`
  background: rgba(255, 255, 255, 0.05);
  padding: 2rem;
  border-radius: 16px;
  margin-bottom: 2rem;
`;

const NewsletterTitle = styled.h4`
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: white;
`;

const NewsletterForm = styled.form`
  display: flex;
  gap: 1rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const NewsletterInput = styled.input`
  flex: 1;
  padding: 0.75rem 1rem;
  border: 1px solid #374151;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 0.875rem;
  
  &::placeholder {
    color: #9ca3af;
  }
  
  &:focus {
    outline: none;
    border-color: var(--primary-color);
  }
`;

const NewsletterButton = styled(motion.button)`
  background: var(--primary-color);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.875rem;
  transition: all 0.3s ease;
  
  &:hover {
    background: var(--primary-light);
  }
`;

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Features', href: '#features' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ];

  const services = [
    { name: 'Express Shipping', href: '#' },
    { name: 'International Freight', href: '#' },
    { name: 'Warehouse Solutions', href: '#' },
    { name: 'Cargo Insurance', href: '#' },
    { name: 'Supply Chain Analytics', href: '#' }
  ];

  const support = [
    { name: 'Help Center', href: '#' },
    { name: 'Track Shipment', href: '#' },
    { name: 'Shipping Calculator', href: '#' },
    { name: 'API Documentation', href: '#' },
    { name: 'Status Page', href: '#' }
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
    hidden: { opacity: 0, y: 20 },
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
    <FooterContainer>
      <FooterContent>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <FooterTop>
            <CompanyInfo variants={itemVariants}>
              <Logo>
                <HiTruck />
                Freight Byte
              </Logo>
              <CompanyDescription>
                Transforming logistics through innovative technology. We provide smart, 
                efficient, and reliable shipping solutions for businesses worldwide.
              </CompanyDescription>
              
              <NewsletterSection>
                <NewsletterTitle>Stay Updated</NewsletterTitle>
                <NewsletterForm>
                  <NewsletterInput 
                    type="email" 
                    placeholder="Enter your email"
                  />
                  <NewsletterButton
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Subscribe
                  </NewsletterButton>
                </NewsletterForm>
              </NewsletterSection>
              
              <SocialLinks>
                <SocialLink
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <HiGlobe />
                </SocialLink>
                <SocialLink
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <HiMail />
                </SocialLink>
                <SocialLink
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <HiPhone />
                </SocialLink>
                <SocialLink
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <HiShieldCheck />
                </SocialLink>
              </SocialLinks>
            </CompanyInfo>

            <FooterSection variants={itemVariants}>
              <FooterTitle>Quick Links</FooterTitle>
              <FooterLinks>
                {quickLinks.map((link, index) => (
                  <FooterLink key={index}>
                    <a href={link.href}>{link.name}</a>
                  </FooterLink>
                ))}
              </FooterLinks>
            </FooterSection>

            <FooterSection variants={itemVariants}>
              <FooterTitle>Services</FooterTitle>
              <FooterLinks>
                {services.map((service, index) => (
                  <FooterLink key={index}>
                    <a href={service.href}>{service.name}</a>
                  </FooterLink>
                ))}
              </FooterLinks>
            </FooterSection>

            <FooterSection variants={itemVariants}>
              <FooterTitle>Support</FooterTitle>
              <FooterLinks>
                {support.map((item, index) => (
                  <FooterLink key={index}>
                    <a href={item.href}>{item.name}</a>
                  </FooterLink>
                ))}
              </FooterLinks>
            </FooterSection>
          </FooterTop>
        </motion.div>

        <FooterBottom>
          <Copyright>
            © 2024 Freight Byte. All rights reserved.
          </Copyright>
          <FooterBottomLinks>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
            <a href="#">GDPR</a>
          </FooterBottomLinks>
        </FooterBottom>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;
