import { Link } from 'react-router-dom';
import styles from './nav.module.css';

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>LOGO</div>
      <ul className={styles.links}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/sobre">sobre</Link></li>
        <li><Link to="/servico">serviço</Link></li>
        <li><Link to="/contato">Contatos</Link></li>
        <li><Link to="/extra">Blog</Link></li>
      </ul>
    </nav>
  );
}
export default Navbar;
