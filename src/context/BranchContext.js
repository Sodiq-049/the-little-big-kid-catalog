// src/context/BranchContext.js
import { createContext, useState, useEffect } from 'react';

export const BranchContext = createContext();

export const WHATSAPP_NUMBERS = {
  Lekki: "+2348101007614",   
  Ikoyi: "+2349087466702"
};


export const BRANCH_NAMES = ['Lekki', 'Ikoyi'];

// "?branch=lekki" -> "Lekki"; anything else -> null
export const parseBranch = (value) =>
  BRANCH_NAMES.find((b) => b.toLowerCase() === String(value || '').trim().toLowerCase()) || null;

// A shared link like /shop-by-age/0?branch=Lekki carries its branch, so customers skip the popup.
// Otherwise use the saved branch, so a page refresh (e.g. on /shop-by-age/3) stays on the same page.
const getInitialBranch = () => {
  const fromLink = parseBranch(new URLSearchParams(window.location.search).get('branch'));
  if (fromLink) {
    sessionStorage.setItem('selectedBranch', fromLink);
    return fromLink;
  }
  return parseBranch(sessionStorage.getItem('selectedBranch'));
};

export const BranchProvider = ({ children }) => {
  const [selectedBranch, setSelectedBranch] = useState(getInitialBranch);
  const [showModal, setShowModal] = useState(() => !selectedBranch);

  useEffect(() => {
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('reset') === 'true') {
    localStorage.removeItem('selectedBranch');
  }
    }, []);

    const selectBranch = (branch, onComplete) => {
  sessionStorage.setItem('selectedBranch', branch);
  setSelectedBranch(branch);
  setShowModal(false);

  if (onComplete && typeof onComplete === 'function') {
    onComplete();
  }
    };

  const clearBranch = () => {
    sessionStorage.removeItem('selectedBranch');
    setSelectedBranch(null);
    setShowModal(true); // Force modal to show
  };

  return (
    <BranchContext.Provider
      value={{ selectedBranch, showModal, selectBranch, clearBranch }}
    >
      {children}
    </BranchContext.Provider>
  );
};