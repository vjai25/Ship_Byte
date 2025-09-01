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
  HiUserGroup,
  HiCalculator
} from 'react-icons/hi';

const FeaturesSection = styled.section`
  padding: 6rem 2rem;
  background: var(--bg-primary);
`;

const RateCalculatorSection = styled(motion.div)`
  margin: 4rem 0;
`;

const RateCalculatorCard = styled(motion.div)`
  background: white;
  border-radius: 25px;
  padding: 3rem;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #3b82f6 0%, #8b5cf6 50%, #f59e0b 100%);
    border-radius: 25px 25px 0 0;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: -50%;
    right: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(59, 130, 246, 0.05) 0%, transparent 70%);
    animation: float 8s ease-in-out infinite;
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-20px) rotate(180deg); }
  }
`;

const RateCalculatorContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }
`;

const RateCalculatorVisual = styled.div`
  position: relative;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const RateCalculatorIcon = styled(motion.div)`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  
  .calculator-main {
    font-size: 4rem;
    filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
  }
`;

const RateCalculatorFloatingElements = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
`;

const RateCalculatorFloatingCard = styled(motion.div)`
  position: absolute;
  background: white;
  border-radius: 12px;
  padding: 1rem;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  font-size: 0.8rem;
  max-width: 150px;
  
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

const RateCalculatorText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const RateCalculatorTitle = styled.h2`
  font-size: clamp(2rem, 4vw, 2.5rem);
  font-weight: 700;
  color: #1f2937;
  line-height: 1.2;
  margin: 0;
`;

const RateCalculatorDescription = styled.p`
  font-size: 1.1rem;
  color: #4b5563;
  line-height: 1.6;
  margin: 0;
`;

const RateCalculatorHighlight = styled.p`
  font-size: 1.1rem;
  color: #3b82f6;
  font-weight: 600;
  font-style: italic;
  margin: 0;
  padding: 1rem;
  background: rgba(59, 130, 246, 0.1);
  border-radius: 12px;
  border-left: 4px solid #3b82f6;
`;

const CalculateRateButton = styled(motion.button)`
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  align-self: flex-start;
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.3);
  
  &:hover {
    background: linear-gradient(135deg, #2563eb, #7c3aed);
    box-shadow: 0 12px 30px rgba(59, 130, 246, 0.4);
  }
  
  @media (max-width: 768px) {
    align-self: center;
  }
`;

const ShipmentManagementSection = styled(motion.div)`
  margin: 4rem 0;
`;

const ShipmentManagementCard = styled(motion.div)`
  background: white;
  border-radius: 25px;
  padding: 3rem;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #10b981 0%, #3b82f6 50%, #8b5cf6 100%);
    border-radius: 25px 25px 0 0;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(16, 185, 129, 0.05) 0%, transparent 70%);
    animation: float 10s ease-in-out infinite;
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-15px) rotate(90deg); }
  }
`;

const ShipmentManagementContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }
`;

const ShipmentManagementText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const ShipmentManagementTitle = styled.h2`
  font-size: clamp(2rem, 4vw, 2.5rem);
  font-weight: 700;
  color: #1f2937;
  line-height: 1.2;
  margin: 0;
`;

const ShipmentManagementDescription = styled.p`
  font-size: 1.1rem;
  color: #4b5563;
  line-height: 1.6;
  margin: 0;
`;

const ShipmentManagementFeatures = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ShipmentFeature = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(59, 130, 246, 0.1));
  border-radius: 12px;
  border-left: 4px solid #10b981;
  
  .feature-icon {
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, #10b981, #3b82f6);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.2rem;
  }
  
  .feature-text {
    font-weight: 600;
    color: #1f2937;
  }
`;

const ShipmentManagementVisual = styled.div`
  position: relative;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ShipmentFlow = styled(motion.div)`
  position: relative;
  width: 100%;
  height: 100%;
`;

const FlowStep = styled(motion.div)`
  position: absolute;
  background: white;
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  border: 2px solid #e5e7eb;
  max-width: 180px;
  text-align: center;
  
  .step-icon {
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #10b981, #3b82f6);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.5rem;
    margin: 0 auto 0.5rem;
  }
  
  .step-title {
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 0.25rem;
    font-size: 0.9rem;
  }
  
  .step-desc {
    font-size: 0.8rem;
    color: #6b7280;
  }
`;

const FlowConnector = styled.div`
  position: absolute;
  height: 2px;
  background: linear-gradient(90deg, #10b981, #3b82f6);
  border-radius: 1px;
  
  &::after {
    content: '';
    position: absolute;
    right: -5px;
    top: -3px;
    width: 0;
    height: 0;
    border-left: 8px solid #3b82f6;
    border-top: 4px solid transparent;
    border-bottom: 4px solid transparent;
  }
`;

const FloatingShipmentElements = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
`;

const FloatingShipmentCard = styled(motion.div)`
  position: absolute;
  background: white;
  border-radius: 12px;
  padding: 0.75rem;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  font-size: 0.75rem;
  max-width: 120px;
  border: 1px solid #e5e7eb;
  
  &:nth-child(1) {
    top: 15%;
    right: 10%;
  }
  
  &:nth-child(2) {
    bottom: 25%;
    left: 5%;
  }
  
  &:nth-child(3) {
    top: 60%;
    right: 5%;
  }
`;

const GlobalNetworkSection = styled(motion.div)`
  margin: 4rem 0;
`;

const GlobalNetworkCard = styled(motion.div)`
  background: white;
  border-radius: 25px;
  padding: 3rem;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #f59e0b 0%, #ef4444 50%, #8b5cf6 100%);
    border-radius: 25px 25px 0 0;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: -50%;
    right: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(245, 158, 11, 0.05) 0%, transparent 70%);
    animation: float 12s ease-in-out infinite;
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-25px) rotate(180deg); }
  }
`;

const GlobalNetworkContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }
`;

const GlobalNetworkVisual = styled.div`
  position: relative;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const WorldMap = styled(motion.div)`
  position: relative;
  width: 200px;
  height: 200px;
  background: linear-gradient(135deg, #1e40af, #3b82f6);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 30px rgba(30, 64, 175, 0.3);
  
  &::before {
    content: '';
    position: absolute;
    top: 10%;
    left: 20%;
    width: 60%;
    height: 60%;
    background: linear-gradient(135deg, #10b981, #059669);
    border-radius: 50%;
    opacity: 0.8;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 60%;
    left: 70%;
    width: 30%;
    height: 30%;
    background: linear-gradient(135deg, #f59e0b, #d97706);
    border-radius: 50%;
    opacity: 0.8;
  }
`;

const NetworkNode = styled(motion.div)`
  position: absolute;
  width: 12px;
  height: 12px;
  background: #ef4444;
  border-radius: 50%;
  border: 3px solid white;
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.3);
  
  &:nth-child(1) { top: 15%; left: 25%; }
  &:nth-child(2) { top: 35%; right: 20%; }
  &:nth-child(3) { bottom: 25%; left: 15%; }
  &:nth-child(4) { bottom: 45%; right: 25%; }
  &:nth-child(5) { top: 50%; left: 50%; }
`;

const NetworkConnection = styled.div`
  position: absolute;
  height: 2px;
  background: linear-gradient(90deg, #ef4444, #f59e0b);
  border-radius: 1px;
  opacity: 0.6;
  
  &:nth-child(1) {
    top: 20%;
    left: 30%;
    width: 40%;
    transform: rotate(15deg);
  }
  
  &:nth-child(2) {
    top: 40%;
    left: 20%;
    width: 35%;
    transform: rotate(-20deg);
  }
  
  &:nth-child(3) {
    bottom: 30%;
    left: 25%;
    width: 45%;
    transform: rotate(25deg);
  }
`;

const FloatingNetworkElements = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
`;

const FloatingNetworkCard = styled(motion.div)`
  position: absolute;
  background: white;
  border-radius: 12px;
  padding: 0.75rem;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  font-size: 0.75rem;
  max-width: 130px;
  border: 1px solid #e5e7eb;
  
  &:nth-child(1) {
    top: 10%;
    left: 10%;
  }
  
  &:nth-child(2) {
    bottom: 20%;
    right: 10%;
  }
  
  &:nth-child(3) {
    top: 60%;
    left: 5%;
  }
`;

const GlobalNetworkText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const GlobalNetworkTitle = styled.h2`
  font-size: clamp(2rem, 4vw, 2.5rem);
  font-weight: 700;
  color: #1f2937;
  line-height: 1.2;
  margin: 0;
`;

const GlobalNetworkDescription = styled.p`
  font-size: 1.1rem;
  color: #4b5563;
  line-height: 1.6;
  margin: 0;
`;

const GlobalNetworkStats = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 1rem;
`;

const NetworkStat = styled(motion.div)`
  text-align: center;
  padding: 1.5rem;
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(239, 68, 68, 0.1));
  border-radius: 16px;
  border: 1px solid rgba(245, 158, 11, 0.2);
  
  .stat-number {
    font-size: 2rem;
    font-weight: 700;
    color: #f59e0b;
    margin-bottom: 0.5rem;
  }
  
  .stat-label {
    font-size: 0.9rem;
    color: #6b7280;
    font-weight: 500;
  }
`;

const NetworkHighlight = styled.p`
  font-size: 1rem;
  color: #f59e0b;
  font-weight: 600;
  font-style: italic;
  margin: 0;
  padding: 1rem;
  background: rgba(245, 158, 11, 0.1);
  border-radius: 12px;
  border-left: 4px solid #f59e0b;
`;

const IntegrationsSection = styled(motion.div)`
  margin: 4rem 0;
`;

const IntegrationsCard = styled(motion.div)`
  background: white;
  border-radius: 25px;
  padding: 3rem;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #8b5cf6 0%, #ec4899 50%, #06b6d4 100%);
    border-radius: 25px 25px 0 0;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(139, 92, 246, 0.05) 0%, transparent 70%);
    animation: float 15s ease-in-out infinite;
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-30px) rotate(270deg); }
  }
`;

const IntegrationsContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }
`;

const IntegrationsText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const IntegrationsTitle = styled.h2`
  font-size: clamp(2rem, 4vw, 2.5rem);
  font-weight: 700;
  color: #1f2937;
  line-height: 1.2;
  margin: 0;
`;

const IntegrationsDescription = styled.p`
  font-size: 1.1rem;
  color: #4b5563;
  line-height: 1.6;
  margin: 0;
`;

const IntegrationsFeatures = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const IntegrationFeature = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(236, 72, 153, 0.1));
  border-radius: 12px;
  border-left: 4px solid #8b5cf6;
  
  .feature-icon {
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, #8b5cf6, #ec4899);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.2rem;
  }
  
  .feature-text {
    font-weight: 600;
    color: #1f2937;
  }
`;

const IntegrationsVisual = styled.div`
  position: relative;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const PlatformConnections = styled(motion.div)`
  position: relative;
  width: 100%;
  height: 100%;
`;

const PlatformIcon = styled(motion.div)`
  position: absolute;
  background: white;
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  border: 2px solid #e5e7eb;
  max-width: 120px;
  text-align: center;
  
  .platform-logo {
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #8b5cf6, #ec4899);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.5rem;
    margin: 0 auto 0.5rem;
  }
  
  .platform-name {
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 0.25rem;
    font-size: 0.8rem;
  }
  
  .platform-status {
    font-size: 0.7rem;
    color: #10b981;
    font-weight: 500;
  }
`;

const ConnectionLine = styled.div`
  position: absolute;
  height: 2px;
  background: linear-gradient(90deg, #8b5cf6, #ec4899);
  border-radius: 1px;
  
  &::after {
    content: '';
    position: absolute;
    right: -5px;
    top: -3px;
    width: 0;
    height: 0;
    border-left: 8px solid #ec4899;
    border-top: 4px solid transparent;
    border-bottom: 4px solid transparent;
  }
`;

const CentralHub = styled(motion.div)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 2rem;
  box-shadow: 0 10px 30px rgba(139, 92, 246, 0.4);
  z-index: 10;
`;

const FloatingIntegrationElements = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
`;

const FloatingIntegrationCard = styled(motion.div)`
  position: absolute;
  background: white;
  border-radius: 12px;
  padding: 0.75rem;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  font-size: 0.75rem;
  max-width: 130px;
  border: 1px solid #e5e7eb;
  
  &:nth-child(1) {
    top: 10%;
    right: 15%;
  }
  
  &:nth-child(2) {
    bottom: 20%;
    left: 10%;
  }
  
  &:nth-child(3) {
    top: 60%;
    right: 5%;
  }
`;

const CustomsSection = styled(motion.div)`
  margin: 4rem 0;
`;

const CustomsCard = styled(motion.div)`
  background: white;
  border-radius: 25px;
  padding: 3rem;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #06b6d4 0%, #0891b2 50%, #0e7490 100%);
    border-radius: 25px 25px 0 0;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: -50%;
    right: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(6, 182, 212, 0.05) 0%, transparent 70%);
    animation: float 18s ease-in-out infinite;
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-35px) rotate(360deg); }
  }
`;

const CustomsContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }
`;

const CustomsVisual = styled.div`
  position: relative;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const CustomsProcess = styled(motion.div)`
  position: relative;
  width: 100%;
  height: 100%;
`;

const CustomsStep = styled(motion.div)`
  position: absolute;
  background: white;
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  border: 2px solid #e5e7eb;
  max-width: 160px;
  text-align: center;
  
  .step-icon {
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #06b6d4, #0891b2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.5rem;
    margin: 0 auto 0.5rem;
  }
  
  .step-title {
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 0.25rem;
    font-size: 0.9rem;
  }
  
  .step-desc {
    font-size: 0.8rem;
    color: #6b7280;
  }
`;

const CustomsConnector = styled.div`
  position: absolute;
  height: 2px;
  background: linear-gradient(90deg, #06b6d4, #0891b2);
  border-radius: 1px;
  
  &::after {
    content: '';
    position: absolute;
    right: -5px;
    top: -3px;
    width: 0;
    height: 0;
    border-left: 8px solid #0891b2;
    border-top: 4px solid transparent;
    border-bottom: 4px solid transparent;
  }
`;

const CustomsDocument = styled(motion.div)`
  position: absolute;
  background: white;
  border-radius: 12px;
  padding: 1rem;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  max-width: 120px;
  text-align: center;
  
  .doc-icon {
    font-size: 2rem;
    margin-bottom: 0.5rem;
  }
  
  .doc-title {
    font-weight: 600;
    color: #1f2937;
    font-size: 0.8rem;
    margin-bottom: 0.25rem;
  }
  
  .doc-status {
    font-size: 0.7rem;
    color: #10b981;
    font-weight: 500;
  }
`;

const FloatingCustomsElements = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
`;

const FloatingCustomsCard = styled(motion.div)`
  position: absolute;
  background: white;
  border-radius: 12px;
  padding: 0.75rem;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  font-size: 0.75rem;
  max-width: 130px;
  border: 1px solid #e5e7eb;
  
  &:nth-child(1) {
    top: 15%;
    left: 15%;
  }
  
  &:nth-child(2) {
    bottom: 25%;
    right: 10%;
  }
  
  &:nth-child(3) {
    top: 70%;
    left: 10%;
  }
`;

const CustomsText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const CustomsTitle = styled.h2`
  font-size: clamp(2rem, 4vw, 2.5rem);
  font-weight: 700;
  color: #1f2937;
  line-height: 1.2;
  margin: 0;
`;

const CustomsDescription = styled.p`
  font-size: 1.1rem;
  color: #4b5563;
  line-height: 1.6;
  margin: 0;
`;

const CustomsFeatures = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const CustomsFeature = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: linear-gradient(135deg, rgba(6, 182, 212, 0.1), rgba(8, 145, 178, 0.1));
  border-radius: 12px;
  border-left: 4px solid #06b6d4;
  
  .feature-icon {
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, #06b6d4, #0891b2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.2rem;
  }
  
  .feature-text {
    font-weight: 600;
    color: #1f2937;
  }
`;

const CustomsHighlight = styled.p`
  font-size: 1rem;
  color: #06b6d4;
  font-weight: 600;
  font-style: italic;
  margin: 0;
  padding: 1rem;
  background: rgba(6, 182, 212, 0.1);
  border-radius: 12px;
  border-left: 4px solid #06b6d4;
`;

const AnalyticsSection = styled(motion.div)`
  margin: 4rem 0;
`;

const AnalyticsCard = styled(motion.div)`
  background: white;
  border-radius: 25px;
  padding: 3rem;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #10b981 0%, #059669 50%, #047857 100%);
    border-radius: 25px 25px 0 0;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(16, 185, 129, 0.05) 0%, transparent 70%);
    animation: float 20s ease-in-out infinite;
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-40px) rotate(90deg); }
  }
`;

const AnalyticsContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }
`;

const AnalyticsText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const AnalyticsTitle = styled.h2`
  font-size: clamp(2rem, 4vw, 2.5rem);
  font-weight: 700;
  color: #1f2937;
  line-height: 1.2;
  margin: 0;
`;

const AnalyticsDescription = styled.p`
  font-size: 1.1rem;
  color: #4b5563;
  line-height: 1.6;
  margin: 0;
`;

const AnalyticsFeatures = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const AnalyticsFeature = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(5, 150, 105, 0.1));
  border-radius: 12px;
  border-left: 4px solid #10b981;
  
  .feature-icon {
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, #10b981, #059669);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.2rem;
  }
  
  .feature-text {
    font-weight: 600;
    color: #1f2937;
  }
`;

const AnalyticsHighlight = styled.p`
  font-size: 1rem;
  color: #10b981;
  font-weight: 600;
  font-style: italic;
  margin: 0;
  padding: 1rem;
  background: rgba(16, 185, 129, 0.1);
  border-radius: 12px;
  border-left: 4px solid #10b981;
`;

const AnalyticsVisual = styled.div`
  position: relative;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const DataDashboard = styled(motion.div)`
  position: relative;
  width: 100%;
  height: 100%;
`;

const DashboardCard = styled(motion.div)`
  position: absolute;
  background: white;
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  border: 2px solid #e5e7eb;
  max-width: 140px;
  text-align: center;
  
  .card-icon {
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, #10b981, #059669);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.2rem;
    margin: 0 auto 0.5rem;
  }
  
  .card-title {
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 0.25rem;
    font-size: 0.8rem;
  }
  
  .card-value {
    font-size: 1.2rem;
    font-weight: 700;
    color: #10b981;
    margin-bottom: 0.25rem;
  }
  
  .card-trend {
    font-size: 0.7rem;
    color: #10b981;
    font-weight: 500;
  }
`;

const ChartLine = styled(motion.div)`
  position: absolute;
  height: 3px;
  background: linear-gradient(90deg, #10b981, #059669);
  border-radius: 2px;
  
  &::before {
    content: '';
    position: absolute;
    top: -2px;
    left: 0;
    width: 100%;
    height: 7px;
    background: linear-gradient(90deg, #10b981, #059669);
    border-radius: 2px;
    opacity: 0.3;
  }
`;

const DataPoint = styled(motion.div)`
  position: absolute;
  width: 8px;
  height: 8px;
  background: #10b981;
  border-radius: 50%;
  border: 2px solid white;
  box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.3);
`;

const FloatingAnalyticsElements = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
`;

const FloatingAnalyticsCard = styled(motion.div)`
  position: absolute;
  background: white;
  border-radius: 12px;
  padding: 0.75rem;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  font-size: 0.75rem;
  max-width: 130px;
  border: 1px solid #e5e7eb;
  
  &:nth-child(1) {
    top: 20%;
    right: 15%;
  }
  
  &:nth-child(2) {
    bottom: 30%;
    left: 10%;
  }
  
  &:nth-child(3) {
    top: 70%;
    right: 10%;
  }
`;

const ProgressRing = styled(motion.div)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 120px;
  height: 120px;
  
  .ring-bg {
    fill: none;
    stroke: #e5e7eb;
    stroke-width: 8;
  }
  
  .ring-progress {
    fill: none;
    stroke: url(#gradient);
    stroke-width: 8;
    stroke-linecap: round;
    stroke-dasharray: 283;
    stroke-dashoffset: 283;
    transform: rotate(-90deg);
    transform-origin: 50% 50%;
  }
  
  .ring-text {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
    
    .percentage {
      font-size: 1.5rem;
      font-weight: 700;
      color: #10b981;
      margin-bottom: 0.25rem;
    }
    
    .label {
      font-size: 0.8rem;
      color: #6b7280;
      font-weight: 500;
    }
  }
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
        <RateCalculatorSection
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <RateCalculatorCard
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)"
            }}
            transition={{ duration: 0.3 }}
          >
            <RateCalculatorContent>
              <RateCalculatorVisual>
                <RateCalculatorIcon
                  animate={{ 
                    y: [-5, 5, -5],
                    rotateY: [0, 5, 0]
                  }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                >
                  <div className="calculator-main">🧮</div>
                </RateCalculatorIcon>
                <RateCalculatorFloatingElements>
                  <RateCalculatorFloatingCard
                    animate={{ 
                      scale: [1, 1.05, 1],
                      rotate: [0, 2, 0]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity, 
                      ease: "easeInOut" 
                    }}
                  >
                    <div style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>📊 Real-time Rates</div>
                    <div style={{ fontSize: '0.7rem', color: '#6b7280' }}>Instant quotes</div>
                  </RateCalculatorFloatingCard>
                  
                  <RateCalculatorFloatingCard
                    animate={{ 
                      scale: [1, 1.05, 1],
                      rotate: [0, -2, 0]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity, 
                      ease: "easeInOut",
                      delay: 1
                    }}
                  >
                    <div style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>⏱️ Delivery Time</div>
                    <div style={{ fontSize: '0.7rem', color: '#6b7280' }}>Accurate ETA</div>
                  </RateCalculatorFloatingCard>
                  
                  <RateCalculatorFloatingCard
                    animate={{ 
                      scale: [1, 1.05, 1],
                      rotate: [0, 2, 0]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity, 
                      ease: "easeInOut",
                      delay: 2
                    }}
                  >
                    <div style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>💰 Best Prices</div>
                    <div style={{ fontSize: '0.7rem', color: '#6b7280' }}>Competitive rates</div>
                  </RateCalculatorFloatingCard>
                </RateCalculatorFloatingElements>
              </RateCalculatorVisual>
              
              <RateCalculatorText>
                <RateCalculatorTitle>Instant Rate & Delivery Time Calculator</RateCalculatorTitle>
                <RateCalculatorDescription>
                  Get accurate shipping quotes in seconds so you can plan and budget with confidence.
                </RateCalculatorDescription>
                <RateCalculatorHighlight>
                  No more waiting for quotes. Know your costs instantly and plan your shipments with precision.
                </RateCalculatorHighlight>
                <CalculateRateButton
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <HiCalculator />
                  Calculate My Rate
                </CalculateRateButton>
              </RateCalculatorText>
            </RateCalculatorContent>
          </RateCalculatorCard>
                 </RateCalculatorSection>

         <ShipmentManagementSection
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
         >
           <ShipmentManagementCard
             whileHover={{ 
               scale: 1.02,
               boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)"
             }}
             transition={{ duration: 0.3 }}
           >
             <ShipmentManagementContent>
               <ShipmentManagementText>
                 <ShipmentManagementTitle>End-to-End Shipment Management</ShipmentManagementTitle>
                 <ShipmentManagementDescription>
                   From booking to delivery, manage your global shipments on one powerful platform.
                 </ShipmentManagementDescription>
                 <ShipmentManagementFeatures>
                   <ShipmentFeature
                     initial={{ opacity: 0, x: -20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.1 }}
                   >
                     <div className="feature-icon">📦</div>
                     <div className="feature-text">Smart Booking & Scheduling</div>
                   </ShipmentFeature>
                   <ShipmentFeature
                     initial={{ opacity: 0, x: -20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.2 }}
                   >
                     <div className="feature-icon">🚚</div>
                     <div className="feature-text">Real-time Tracking & Updates</div>
                   </ShipmentFeature>
                   <ShipmentFeature
                     initial={{ opacity: 0, x: -20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.3 }}
                   >
                     <div className="feature-icon">📋</div>
                     <div className="feature-text">Automated Documentation</div>
                   </ShipmentFeature>
                   <ShipmentFeature
                     initial={{ opacity: 0, x: -20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.4 }}
                   >
                     <div className="feature-icon">🎯</div>
                     <div className="feature-text">Delivery Confirmation</div>
                   </ShipmentFeature>
                 </ShipmentManagementFeatures>
               </ShipmentManagementText>
               
               <ShipmentManagementVisual>
                 <ShipmentFlow
                   initial={{ opacity: 0, scale: 0.8 }}
                   whileInView={{ opacity: 1, scale: 1 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.8 }}
                 >
                   <FlowStep
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.1 }}
                     style={{ top: '10%', left: '20%' }}
                   >
                     <div className="step-icon">📝</div>
                     <div className="step-title">Book Shipment</div>
                     <div className="step-desc">Easy online booking</div>
                   </FlowStep>
                   
                   <FlowStep
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.3 }}
                     style={{ top: '40%', left: '50%' }}
                   >
                     <div className="step-icon">🚚</div>
                     <div className="step-title">Pickup & Transit</div>
                     <div className="step-desc">Real-time updates</div>
                   </FlowStep>
                   
                   <FlowStep
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.5 }}
                     style={{ top: '70%', left: '80%' }}
                   >
                     <div className="step-icon">✅</div>
                     <div className="step-title">Delivered</div>
                     <div className="step-desc">Confirmation & proof</div>
                   </FlowStep>
                   
                   <FlowConnector
                     style={{ 
                       top: '25%', 
                       left: '35%', 
                       width: '20%', 
                       transform: 'rotate(45deg)' 
                     }}
                   />
                   <FlowConnector
                     style={{ 
                       top: '55%', 
                       left: '65%', 
                       width: '20%', 
                       transform: 'rotate(45deg)' 
                     }}
                   />
                 </ShipmentFlow>
                 
                 <FloatingShipmentElements>
                   <FloatingShipmentCard
                     animate={{ 
                       scale: [1, 1.05, 1],
                       rotate: [0, 2, 0]
                     }}
                     transition={{ 
                       duration: 3, 
                       repeat: Infinity, 
                       ease: "easeInOut" 
                     }}
                   >
                     <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>📊 Analytics</div>
                     <div style={{ fontSize: '0.6rem', color: '#6b7280' }}>Performance insights</div>
                   </FloatingShipmentCard>
                   
                   <FloatingShipmentCard
                     animate={{ 
                       scale: [1, 1.05, 1],
                       rotate: [0, -2, 0]
                     }}
                     transition={{ 
                       duration: 3, 
                       repeat: Infinity, 
                       ease: "easeInOut",
                       delay: 1
                     }}
                   >
                     <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>🔔 Notifications</div>
                     <div style={{ fontSize: '0.6rem', color: '#6b7280' }}>Real-time alerts</div>
                   </FloatingShipmentCard>
                   
                   <FloatingShipmentCard
                     animate={{ 
                       scale: [1, 1.05, 1],
                       rotate: [0, 2, 0]
                     }}
                     transition={{ 
                       duration: 3, 
                       repeat: Infinity, 
                       ease: "easeInOut",
                       delay: 2
                     }}
                   >
                     <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>📱 Mobile App</div>
                     <div style={{ fontSize: '0.6rem', color: '#6b7280' }}>On-the-go access</div>
                   </FloatingShipmentCard>
                 </FloatingShipmentElements>
               </ShipmentManagementVisual>
             </ShipmentManagementContent>
           </ShipmentManagementCard>
         </ShipmentManagementSection>

         <GlobalNetworkSection
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
         >
           <GlobalNetworkCard
             whileHover={{ 
               scale: 1.02,
               boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)"
             }}
             transition={{ duration: 0.3 }}
           >
             <GlobalNetworkContent>
               <GlobalNetworkVisual>
                 <WorldMap
                   animate={{ 
                     rotate: [0, 360],
                     scale: [1, 1.05, 1]
                   }}
                   transition={{ 
                     rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                     scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                   }}
                 >
                   <NetworkNode
                     animate={{ 
                       scale: [1, 1.2, 1],
                       opacity: [0.7, 1, 0.7]
                     }}
                     transition={{ 
                       duration: 2, 
                       repeat: Infinity, 
                       ease: "easeInOut" 
                     }}
                   />
                   <NetworkNode
                     animate={{ 
                       scale: [1, 1.2, 1],
                       opacity: [0.7, 1, 0.7]
                     }}
                     transition={{ 
                       duration: 2, 
                       repeat: Infinity, 
                       ease: "easeInOut",
                       delay: 0.5
                     }}
                   />
                   <NetworkNode
                     animate={{ 
                       scale: [1, 1.2, 1],
                       opacity: [0.7, 1, 0.7]
                     }}
                     transition={{ 
                       duration: 2, 
                       repeat: Infinity, 
                       ease: "easeInOut",
                       delay: 1
                     }}
                   />
                   <NetworkNode
                     animate={{ 
                       scale: [1, 1.2, 1],
                       opacity: [0.7, 1, 0.7]
                     }}
                     transition={{ 
                       duration: 2, 
                       repeat: Infinity, 
                       ease: "easeInOut",
                       delay: 1.5
                     }}
                   />
                   <NetworkNode
                     animate={{ 
                       scale: [1, 1.2, 1],
                       opacity: [0.7, 1, 0.7]
                     }}
                     transition={{ 
                       duration: 2, 
                       repeat: Infinity, 
                       ease: "easeInOut",
                       delay: 2
                     }}
                   />
                 </WorldMap>
                 
                 <NetworkConnection />
                 <NetworkConnection />
                 <NetworkConnection />
                 
                 <FloatingNetworkElements>
                   <FloatingNetworkCard
                     animate={{ 
                       scale: [1, 1.05, 1],
                       rotate: [0, 2, 0]
                     }}
                     transition={{ 
                       duration: 3, 
                       repeat: Infinity, 
                       ease: "easeInOut" 
                     }}
                   >
                     <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>🌍 Global Reach</div>
                     <div style={{ fontSize: '0.6rem', color: '#6b7280' }}>200+ countries</div>
                   </FloatingNetworkCard>
                   
                   <FloatingNetworkCard
                     animate={{ 
                       scale: [1, 1.05, 1],
                       rotate: [0, -2, 0]
                     }}
                     transition={{ 
                       duration: 3, 
                       repeat: Infinity, 
                       ease: "easeInOut",
                       delay: 1
                     }}
                   >
                     <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>🤝 Partners</div>
                     <div style={{ fontSize: '0.6rem', color: '#6b7280' }}>500+ logistics</div>
                   </FloatingNetworkCard>
                   
                   <FloatingNetworkCard
                     animate={{ 
                       scale: [1, 1.05, 1],
                       rotate: [0, 2, 0]
                     }}
                     transition={{ 
                       duration: 3, 
                       repeat: Infinity, 
                       ease: "easeInOut",
                       delay: 2
                     }}
                   >
                     <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>⚡ Speed</div>
                     <div style={{ fontSize: '0.6rem', color: '#6b7280' }}>Fast delivery</div>
                   </FloatingNetworkCard>
                 </FloatingNetworkElements>
               </GlobalNetworkVisual>
               
               <GlobalNetworkText>
                 <GlobalNetworkTitle>Worldwide Logistics Network</GlobalNetworkTitle>
                 <GlobalNetworkDescription>
                   Connect with a vast network of trusted logistics partners across the globe, ensuring reliable and efficient shipping solutions for your international business needs.
                 </GlobalNetworkDescription>
                 
                 <GlobalNetworkStats>
                   <NetworkStat
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.1 }}
                   >
                     <div className="stat-number">200+</div>
                     <div className="stat-label">Countries Covered</div>
                   </NetworkStat>
                   
                   <NetworkStat
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.2 }}
                   >
                     <div className="stat-number">500+</div>
                     <div className="stat-label">Logistics Partners</div>
                   </NetworkStat>
                   
                   <NetworkStat
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.3 }}
                   >
                     <div className="stat-number">24/7</div>
                     <div className="stat-label">Support Available</div>
                   </NetworkStat>
                   
                   <NetworkStat
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.4 }}
                   >
                     <div className="stat-number">99.9%</div>
                     <div className="stat-label">Success Rate</div>
                   </NetworkStat>
                 </GlobalNetworkStats>
                 
                 <NetworkHighlight>
                   Experience seamless global logistics with our extensive network of verified partners, ensuring your shipments reach every corner of the world efficiently and reliably.
                 </NetworkHighlight>
               </GlobalNetworkText>
             </GlobalNetworkContent>
           </GlobalNetworkCard>
         </GlobalNetworkSection>

         <IntegrationsSection
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
         >
           <IntegrationsCard
             whileHover={{ 
               scale: 1.02,
               boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)"
             }}
             transition={{ duration: 0.3 }}
           >
             <IntegrationsContent>
               <IntegrationsText>
                 <IntegrationsTitle>Seamless Integrations for Effortless Shipping</IntegrationsTitle>
                 <IntegrationsDescription>
                   Connect your Shopify, WooCommerce, Amazon, or other selling platforms directly with Freight Byte. Automate order fulfillment and shipping without any technical hassle.
                 </IntegrationsDescription>
                 <IntegrationsFeatures>
                   <IntegrationFeature
                     initial={{ opacity: 0, x: -20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.1 }}
                   >
                     <div className="feature-icon">🛒</div>
                     <div className="feature-text">One-Click Platform Connection</div>
                   </IntegrationFeature>
                   <IntegrationFeature
                     initial={{ opacity: 0, x: -20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.2 }}
                   >
                     <div className="feature-icon">⚡</div>
                     <div className="feature-text">Automated Order Sync</div>
                   </IntegrationFeature>
                   <IntegrationFeature
                     initial={{ opacity: 0, x: -20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.3 }}
                   >
                     <div className="feature-icon">🔗</div>
                     <div className="feature-text">Real-time Inventory Updates</div>
                   </IntegrationFeature>
                   <IntegrationFeature
                     initial={{ opacity: 0, x: -20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.4 }}
                   >
                     <div className="feature-icon">📊</div>
                     <div className="feature-text">Unified Dashboard View</div>
                   </IntegrationFeature>
                 </IntegrationsFeatures>
               </IntegrationsText>
               
               <IntegrationsVisual>
                 <PlatformConnections
                   initial={{ opacity: 0, scale: 0.8 }}
                   whileInView={{ opacity: 1, scale: 1 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.8 }}
                 >
                   <CentralHub
                     animate={{ 
                       scale: [1, 1.1, 1],
                       rotate: [0, 5, 0]
                     }}
                     transition={{ 
                       duration: 3, 
                       repeat: Infinity, 
                       ease: "easeInOut" 
                     }}
                   >
                     🔗
                   </CentralHub>
                   
                   <PlatformIcon
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.1 }}
                     style={{ top: '10%', left: '20%' }}
                   >
                     <div className="platform-logo">🛍️</div>
                     <div className="platform-name">Shopify</div>
                     <div className="platform-status">Connected</div>
                   </PlatformIcon>
                   
                   <PlatformIcon
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.2 }}
                     style={{ top: '20%', right: '15%' }}
                   >
                     <div className="platform-logo">📦</div>
                     <div className="platform-name">WooCommerce</div>
                     <div className="platform-status">Connected</div>
                   </PlatformIcon>
                   
                   <PlatformIcon
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.3 }}
                     style={{ bottom: '30%', left: '10%' }}
                   >
                     <div className="platform-logo">📚</div>
                     <div className="platform-name">Amazon</div>
                     <div className="platform-status">Connected</div>
                   </PlatformIcon>
                   
                   <PlatformIcon
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.4 }}
                     style={{ bottom: '20%', right: '25%' }}
                   >
                     <div className="platform-logo">🛒</div>
                     <div className="platform-name">eBay</div>
                     <div className="platform-status">Connected</div>
                   </PlatformIcon>
                   
                   <ConnectionLine
                     style={{ 
                       top: '20%', 
                       left: '35%', 
                       width: '25%', 
                       transform: 'rotate(-30deg)' 
                     }}
                   />
                   <ConnectionLine
                     style={{ 
                       top: '25%', 
                       left: '65%', 
                       width: '20%', 
                       transform: 'rotate(30deg)' 
                     }}
                   />
                   <ConnectionLine
                     style={{ 
                       bottom: '35%', 
                       left: '25%', 
                       width: '30%', 
                       transform: 'rotate(45deg)' 
                     }}
                   />
                   <ConnectionLine
                     style={{ 
                       bottom: '25%', 
                       left: '70%', 
                       width: '25%', 
                       transform: 'rotate(-45deg)' 
                     }}
                   />
                   
                   <FloatingIntegrationElements>
                     <FloatingIntegrationCard
                       animate={{ 
                         scale: [1, 1.05, 1],
                         rotate: [0, 2, 0]
                       }}
                       transition={{ 
                         duration: 3, 
                         repeat: Infinity, 
                         ease: "easeInOut" 
                       }}
                     >
                       <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>🔄 Auto Sync</div>
                       <div style={{ fontSize: '0.6rem', color: '#6b7280' }}>Real-time updates</div>
                     </FloatingIntegrationCard>
                     
                     <FloatingIntegrationCard
                       animate={{ 
                         scale: [1, 1.05, 1],
                         rotate: [0, -2, 0]
                       }}
                       transition={{ 
                         duration: 3, 
                         repeat: Infinity, 
                         ease: "easeInOut",
                         delay: 1
                       }}
                     >
                       <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>📱 Mobile Ready</div>
                       <div style={{ fontSize: '0.6rem', color: '#6b7280' }}>Manage anywhere</div>
                     </FloatingIntegrationCard>
                     
                     <FloatingIntegrationCard
                       animate={{ 
                         scale: [1, 1.05, 1],
                         rotate: [0, 2, 0]
                       }}
                       transition={{ 
                         duration: 3, 
                         repeat: Infinity, 
                         ease: "easeInOut",
                         delay: 2
                       }}
                     >
                       <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>🔒 Secure API</div>
                       <div style={{ fontSize: '0.6rem', color: '#6b7280' }}>Enterprise security</div>
                     </FloatingIntegrationCard>
                   </FloatingIntegrationElements>
                 </PlatformConnections>
               </IntegrationsVisual>
             </IntegrationsContent>
           </IntegrationsCard>
         </IntegrationsSection>

         <CustomsSection
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
         >
           <CustomsCard
             whileHover={{ 
               scale: 1.02,
               boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)"
             }}
             transition={{ duration: 0.3 }}
           >
             <CustomsContent>
               <CustomsVisual>
                 <CustomsProcess
                   initial={{ opacity: 0, scale: 0.8 }}
                   whileInView={{ opacity: 1, scale: 1 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.8 }}
                 >
                   <CustomsStep
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.1 }}
                     style={{ top: '10%', left: '20%' }}
                   >
                     <div className="step-icon">📋</div>
                     <div className="step-title">Document Preparation</div>
                     <div className="step-desc">Complete paperwork</div>
                   </CustomsStep>
                   
                   <CustomsStep
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.3 }}
                     style={{ top: '40%', left: '50%' }}
                   >
                     <div className="step-icon">🔍</div>
                     <div className="step-title">Customs Review</div>
                     <div className="step-desc">Expert verification</div>
                   </CustomsStep>
                   
                   <CustomsStep
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.5 }}
                     style={{ top: '70%', left: '80%' }}
                   >
                     <div className="step-icon">✅</div>
                     <div className="step-title">Clearance Approved</div>
                     <div className="step-desc">Shipment released</div>
                   </CustomsStep>
                   
                   <CustomsConnector
                     style={{ 
                       top: '25%', 
                       left: '35%', 
                       width: '20%', 
                       transform: 'rotate(45deg)' 
                     }}
                   />
                   <CustomsConnector
                     style={{ 
                       top: '55%', 
                       left: '65%', 
                       width: '20%', 
                       transform: 'rotate(45deg)' 
                     }}
                   />
                   
                   <CustomsDocument
                     initial={{ opacity: 0, scale: 0.8 }}
                     whileInView={{ opacity: 1, scale: 1 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.7 }}
                     style={{ top: '25%', right: '10%' }}
                   >
                     <div className="doc-icon">📄</div>
                     <div className="doc-title">Commercial Invoice</div>
                     <div className="doc-status">Ready</div>
                   </CustomsDocument>
                   
                   <CustomsDocument
                     initial={{ opacity: 0, scale: 0.8 }}
                     whileInView={{ opacity: 1, scale: 1 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.9 }}
                     style={{ bottom: '40%', left: '5%' }}
                   >
                     <div className="doc-icon">📦</div>
                     <div className="doc-title">Packing List</div>
                     <div className="doc-status">Complete</div>
                   </CustomsDocument>
                   
                   <FloatingCustomsElements>
                     <FloatingCustomsCard
                       animate={{ 
                         scale: [1, 1.05, 1],
                         rotate: [0, 2, 0]
                       }}
                       transition={{ 
                         duration: 3, 
                         repeat: Infinity, 
                         ease: "easeInOut" 
                       }}
                     >
                       <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>🌍 Global Expertise</div>
                       <div style={{ fontSize: '0.6rem', color: '#6b7280' }}>200+ countries</div>
                     </FloatingCustomsCard>
                     
                     <FloatingCustomsCard
                       animate={{ 
                         scale: [1, 1.05, 1],
                         rotate: [0, -2, 0]
                       }}
                       transition={{ 
                         duration: 3, 
                         repeat: Infinity, 
                         ease: "easeInOut",
                         delay: 1
                       }}
                     >
                       <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>⚡ Fast Processing</div>
                       <div style={{ fontSize: '0.6rem', color: '#6b7280' }}>24-48 hours</div>
                     </FloatingCustomsCard>
                     
                     <FloatingCustomsCard
                       animate={{ 
                         scale: [1, 1.05, 1],
                         rotate: [0, 2, 0]
                       }}
                       transition={{ 
                         duration: 3, 
                         repeat: Infinity, 
                         ease: "easeInOut",
                         delay: 2
                       }}
                     >
                       <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>📞 Expert Support</div>
                       <div style={{ fontSize: '0.6rem', color: '#6b7280' }}>Dedicated team</div>
                     </FloatingCustomsCard>
                   </FloatingCustomsElements>
                 </CustomsProcess>
               </CustomsVisual>
               
               <CustomsText>
                 <CustomsTitle>Hassle-Free Customs Clearance</CustomsTitle>
                 <CustomsDescription>
                   We handle all regulatory paperwork and customs clearance, ensuring your shipments pass smoothly through borders without delays.
                 </CustomsDescription>
                 <CustomsFeatures>
                   <CustomsFeature
                     initial={{ opacity: 0, x: 20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.1 }}
                   >
                     <div className="feature-icon">📋</div>
                     <div className="feature-text">Complete Documentation</div>
                   </CustomsFeature>
                   <CustomsFeature
                     initial={{ opacity: 0, x: 20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.2 }}
                   >
                     <div className="feature-icon">🔍</div>
                     <div className="feature-text">Expert Compliance</div>
                   </CustomsFeature>
                   <CustomsFeature
                     initial={{ opacity: 0, x: 20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.3 }}
                   >
                     <div className="feature-icon">⚡</div>
                     <div className="feature-text">Fast Processing</div>
                   </CustomsFeature>
                   <CustomsFeature
                     initial={{ opacity: 0, x: 20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.4 }}
                   >
                     <div className="feature-icon">🌍</div>
                     <div className="feature-text">Global Coverage</div>
                   </CustomsFeature>
                 </CustomsFeatures>
                 <CustomsHighlight>
                   Our customs experts ensure compliance with international regulations, minimizing delays and maximizing your shipping efficiency across all borders.
                 </CustomsHighlight>
               </CustomsText>
             </CustomsContent>
           </CustomsCard>
         </CustomsSection>

         <AnalyticsSection
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
         >
           <AnalyticsCard
             whileHover={{ 
               scale: 1.02,
               boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)"
             }}
             transition={{ duration: 0.3 }}
           >
             <AnalyticsContent>
               <AnalyticsText>
                 <AnalyticsTitle>Advanced Analytics & Insights</AnalyticsTitle>
                 <AnalyticsDescription>
                   Get real-time visibility into your logistics operations with AI-powered analytics that help you optimize costs, improve efficiency, and make data-driven decisions.
                 </AnalyticsDescription>
                 <AnalyticsFeatures>
                   <AnalyticsFeature
                     initial={{ opacity: 0, x: -20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.1 }}
                   >
                     <div className="feature-icon">📊</div>
                     <div className="feature-text">Real-time Performance Metrics</div>
                   </AnalyticsFeature>
                   <AnalyticsFeature
                     initial={{ opacity: 0, x: -20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.2 }}
                   >
                     <div className="feature-icon">🤖</div>
                     <div className="feature-text">AI-Powered Predictions</div>
                   </AnalyticsFeature>
                   <AnalyticsFeature
                     initial={{ opacity: 0, x: -20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.3 }}
                   >
                     <div className="feature-icon">💰</div>
                     <div className="feature-text">Cost Optimization Insights</div>
                   </AnalyticsFeature>
                   <AnalyticsFeature
                     initial={{ opacity: 0, x: -20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.4 }}
                   >
                     <div className="feature-icon">📈</div>
                     <div className="feature-text">Trend Analysis & Reports</div>
                   </AnalyticsFeature>
                 </AnalyticsFeatures>
                 <AnalyticsHighlight>
                   Transform your logistics data into actionable insights with our advanced analytics platform, helping you stay ahead of the competition and maximize operational efficiency.
                 </AnalyticsHighlight>
               </AnalyticsText>
               
               <AnalyticsVisual>
                 <DataDashboard
                   initial={{ opacity: 0, scale: 0.8 }}
                   whileInView={{ opacity: 1, scale: 1 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.8 }}
                 >
                   <svg width="120" height="120" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
                     <defs>
                       <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                         <stop offset="0%" stopColor="#10b981" />
                         <stop offset="100%" stopColor="#059669" />
                       </linearGradient>
                     </defs>
                     <circle
                       className="ring-bg"
                       cx="60"
                       cy="60"
                       r="45"
                     />
                     <motion.circle
                       className="ring-progress"
                       cx="60"
                       cy="60"
                       r="45"
                       initial={{ strokeDashoffset: 283 }}
                       whileInView={{ strokeDashoffset: 70 }}
                       viewport={{ once: true }}
                       transition={{ duration: 2, ease: "easeOut" }}
                     />
                   </svg>
                   
                   <div className="ring-text">
                     <div className="percentage">85%</div>
                     <div className="label">Efficiency</div>
                   </div>
                   
                   <DashboardCard
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.1 }}
                     style={{ top: '10%', left: '20%' }}
                   >
                     <div className="card-icon">📊</div>
                     <div className="card-title">Cost Savings</div>
                     <div className="card-value">32%</div>
                     <div className="card-trend">↑ +5.2%</div>
                   </DashboardCard>
                   
                   <DashboardCard
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.2 }}
                     style={{ top: '20%', right: '15%' }}
                   >
                     <div className="card-icon">🚚</div>
                     <div className="card-title">Delivery Time</div>
                     <div className="card-value">2.3d</div>
                     <div className="card-trend">↓ -0.8d</div>
                   </DashboardCard>
                   
                   <DashboardCard
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.3 }}
                     style={{ bottom: '30%', left: '10%' }}
                   >
                     <div className="card-icon">🎯</div>
                     <div className="card-title">Success Rate</div>
                     <div className="card-value">98.7%</div>
                     <div className="card-trend">↑ +1.2%</div>
                   </DashboardCard>
                   
                   <DashboardCard
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.4 }}
                     style={{ bottom: '20%', right: '25%' }}
                   >
                     <div className="card-icon">⚡</div>
                     <div className="card-title">Response Time</div>
                     <div className="card-value">1.2h</div>
                     <div className="card-trend">↓ -0.5h</div>
                   </DashboardCard>
                   
                   <ChartLine
                     initial={{ width: 0 }}
                     whileInView={{ width: '60%' }}
                     viewport={{ once: true }}
                     transition={{ duration: 1, delay: 0.5 }}
                     style={{ 
                       top: '35%', 
                       left: '20%', 
                       transform: 'rotate(15deg)' 
                     }}
                   />
                   
                   <ChartLine
                     initial={{ width: 0 }}
                     whileInView={{ width: '50%' }}
                     viewport={{ once: true }}
                     transition={{ duration: 1, delay: 0.7 }}
                     style={{ 
                       top: '65%', 
                       left: '25%', 
                       transform: 'rotate(-20deg)' 
                     }}
                   />
                   
                   <DataPoint
                     initial={{ scale: 0 }}
                     whileInView={{ scale: 1 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.5, delay: 0.6 }}
                     style={{ top: '35%', left: '50%' }}
                   />
                   
                   <DataPoint
                     initial={{ scale: 0 }}
                     whileInView={{ scale: 1 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.5, delay: 0.8 }}
                     style={{ top: '65%', left: '55%' }}
                   />
                   
                   <FloatingAnalyticsElements>
                     <FloatingAnalyticsCard
                       animate={{ 
                         scale: [1, 1.05, 1],
                         rotate: [0, 2, 0]
                       }}
                       transition={{ 
                         duration: 3, 
                         repeat: Infinity, 
                         ease: "easeInOut" 
                       }}
                     >
                       <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>📊 Live Data</div>
                       <div style={{ fontSize: '0.6rem', color: '#6b7280' }}>Real-time updates</div>
                     </FloatingAnalyticsCard>
                     
                     <FloatingAnalyticsCard
                       animate={{ 
                         scale: [1, 1.05, 1],
                         rotate: [0, -2, 0]
                       }}
                       transition={{ 
                         duration: 3, 
                         repeat: Infinity, 
                         ease: "easeInOut",
                         delay: 1
                       }}
                     >
                       <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>🤖 AI Insights</div>
                       <div style={{ fontSize: '0.6rem', color: '#6b7280' }}>Smart predictions</div>
                     </FloatingAnalyticsCard>
                     
                     <FloatingAnalyticsCard
                       animate={{ 
                         scale: [1, 1.05, 1],
                         rotate: [0, 2, 0]
                       }}
                       transition={{ 
                         duration: 3, 
                         repeat: Infinity, 
                         ease: "easeInOut",
                         delay: 2
                       }}
                     >
                       <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>📈 Trends</div>
                       <div style={{ fontSize: '0.6rem', color: '#6b7280' }}>Pattern analysis</div>
                     </FloatingAnalyticsCard>
                   </FloatingAnalyticsElements>
                 </DataDashboard>
               </AnalyticsVisual>
             </AnalyticsContent>
           </AnalyticsCard>
         </AnalyticsSection>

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
