import React from 'react';
import styles from './EmployeeDashboard.module.css';
import arrowRight from '../../assets/JoinerPortalIcons/arrowRight.svg';
import DashboardHeader from '../../components/Dashboard_Header/DashboardHeader';
import EmployeeCardsGrid from '../../components/Cards/EmployeeCardsGrid';

const EmployeeDashboard = () => {
  return (
    <main className={styles.mainContent}>
      <div className={styles.contentWrapper}>
        <figure className={styles.arrowContainer}>
          <img src={arrowRight} alt="Arrow Right" className={styles.arrowIcon} />
        </figure>
        
        <DashboardHeader />
        
        <div className={styles.cardSection}>
          <EmployeeCardsGrid />
        </div>
      </div>
    </main>
  );
};

export default EmployeeDashboard;
