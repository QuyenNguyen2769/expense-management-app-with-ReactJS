import React from 'react';
import { 
  FaUtensils, FaPumpSoap, FaTshirt, FaMagic, FaGlassCheers, 
  FaPills, FaBook, FaFaucet, FaTrain, FaMobileAlt, FaHome, 
  FaShoppingCart, FaFemale, FaShip, FaStar, FaWallet, FaPiggyBank, 
  FaGift, FaMoneyBillWave, FaCoins, FaHandHoldingUsd 
} from 'react-icons/fa';

const iconMap = {
  FaUtensils: <FaUtensils />,
  FaPumpSoap: <FaPumpSoap />,
  FaTshirt: <FaTshirt />,
  FaMagic: <FaMagic />,
  FaGlassCheers: <FaGlassCheers />,
  FaPills: <FaPills />,
  FaBook: <FaBook />,
  FaFaucet: <FaFaucet />,
  FaTrain: <FaTrain />,
  FaMobileAlt: <FaMobileAlt />,
  FaHome: <FaHome />,
  FaShoppingCart: <FaShoppingCart />,
  FaFemale: <FaFemale />,
  FaShip: <FaShip />,
  FaStar: <FaStar />,
  FaWallet: <FaWallet />,
  FaPiggyBank: <FaPiggyBank />,
  FaGift: <FaGift />,
  FaMoneyBillWave: <FaMoneyBillWave />,
  FaCoins: <FaCoins />,
  FaHandHoldingUsd: <FaHandHoldingUsd />,
};

export const renderIcon = (iconName) => {
  return iconMap[iconName] || <FaStar />;
};
