import React from 'react';
import styles from './EmptyState.module.css';

function EmptyState() {
  return (
    <div className={styles.emptyContainer}>
      <div className={styles.illustration}>
        <div className={styles.cloud}>☁️</div>
        <div className={styles.sun}>☀️</div>
        <div className={styles.rain}>🌧️</div>
      </div>
      <h3 className={styles.title}>Descubra o clima</h3>
      <p className={styles.description}>
        Pesquise qualquer cidade do mundo e obtenha informações precisas sobre o clima em tempo real
      </p>
      <div className={styles.features}>
        <div className={styles.feature}>
          <span className={styles.featureIcon}>🌡️</span>
          <span className={styles.featureText}>Temperatura</span>
        </div>
        <div className={styles.feature}>
          <span className={styles.featureIcon}>💧</span>
          <span className={styles.featureText}>Umidade</span>
        </div>
        <div className={styles.feature}>
          <span className={styles.featureIcon}>🌤️</span>
          <span className={styles.featureText}>Condições</span>
        </div>
      </div>
    </div>
  );
}

export default EmptyState;