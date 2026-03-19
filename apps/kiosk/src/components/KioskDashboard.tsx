import { AnimatePresence, motion } from 'framer-motion';
import { useRealtimeAnalytics } from '../hooks/useRealtimeAnalytics';
import { formatEuroCents, formatPercent } from '../lib/format';

const widgetVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, x: -20 },
};

export function KioskDashboard() {
  const analytics = useRealtimeAnalytics();

  return (
    <div className="dashboard">
      <div className="command-bar">
        <strong>Wizards Snacks — Centre de Contrôle</strong>
        <span className="subtle">Ctrl+K • auto-refresh 5s</span>
      </div>

      <AnimatePresence>
        <motion.section className="widget col-span-2" variants={widgetVariants} initial="hidden" animate="visible" exit="exit">
          <h3>Revenus temps réel</h3>
          <p className="value">{formatEuroCents(analytics.revenueCents)}</p>
          <p className="subtle">Marge moyenne: {formatPercent(analytics.marginRate)}</p>
        </motion.section>

        <motion.section className="widget" variants={widgetVariants} initial="hidden" animate="visible" exit="exit">
          <h3>Commandes en attente</h3>
          <p className="value">{analytics.pendingOrders}</p>
          <p className="subtle">OMS sync toutes les 5 secondes</p>
        </motion.section>

        <motion.section className="widget" variants={widgetVariants} initial="hidden" animate="visible" exit="exit">
          <h3>Stock critique</h3>
          <p className="value">{analytics.criticalStockCount}</p>
          <p className="subtle">Produits sous seuil d’alerte</p>
        </motion.section>

        <motion.section className="widget alert col-span-2" variants={widgetVariants} initial="hidden" animate="visible" exit="exit">
          <h3>Alertes douane 2026</h3>
          <p className="value">{analytics.customsAlertsCount}</p>
          <ul className="list">
            <li>Taxe petits colis appliquée avant paiement</li>
            <li>Vérifier ELO sur les lots transmanche</li>
            <li>Contrôler les dossiers H7 de la journée</li>
          </ul>
        </motion.section>
      </AnimatePresence>
    </div>
  );
}
