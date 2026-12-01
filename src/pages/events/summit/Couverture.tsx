import '../../../styles/summit-couverture.css';
import { cn } from '../../../lib/utils';
import Piece from './Piece';

/**
 * Couverture graphique de l'IROKO Innovation Summit (lot 14), à la place d'une photo (il n'en existe aucune : jamais de
 * fausse photo) : sur fond nuit et maillage de simulation, la pièce fil rouge avec ses zones de contrainte en soleil,
 * et le message du sommet, une phrase par ligne. Décorative : le nom et les faits de l'événement sont écrits à côté.
 * Remplit son cadre (carte de /accueil, carte de la liste, en-tête de la fiche).
 */
export default function Couverture({ message, className }: { message: string; className?: string }) {
  const lignes = message.split(/(?<=\.)\s+/).filter(Boolean);
  return (
    <div className={cn('sm-couverture', className)} aria-hidden="true">
      <div className="sm-couverture-maillage" />
      <div className="sm-couverture-lueur" />
      <Piece contraintes className="sm-couverture-piece" />
      <p className="sm-couverture-message">
        {lignes.map((ligne) => (
          <span key={ligne}>{ligne}</span>
        ))}
      </p>
    </div>
  );
}
