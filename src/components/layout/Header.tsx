import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Truck, Shield, Users, Phone, User, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleAuthAction = () => {
    if (user) {
      signOut();
    } else {
      navigate('/auth');
    }
  };

  const handleOrderClick = () => {
    navigate('/new-order');
  };

  return (
    <header className="bg-card/95 backdrop-blur-md border-b border-border shadow-card sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-xl shadow-medical">
              <Truck className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">PharmaDelivery</h1>
              <p className="text-sm text-muted-foreground">Québec Professionnel</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/pharmacies" className="text-foreground hover:text-primary transition-colors font-medium">
              Pharmacies
            </Link>
            <Link to="/suivi" className="text-foreground hover:text-primary transition-colors font-medium">
              Suivi
            </Link>
            <Link to="/reglementation" className="text-foreground hover:text-primary transition-colors font-medium">
              Réglementation
            </Link>
            <a href="/#contact" className="text-foreground hover:text-primary transition-colors font-medium">
              Contact
            </a>
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button 
              variant="outline" 
              size="sm"
              onClick={handleAuthAction}
            >
              {user ? (
                <>
                  <LogOut className="w-4 h-4 mr-2" />
                  Déconnexion
                </>
              ) : (
                <>
                  <User className="w-4 h-4 mr-2" />
                  Connexion
                </>
              )}
            </Button>
            {user && (
              <Button variant="default" size="sm" onClick={handleOrderClick}>
                Commander
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4 animate-fade-in">
            <div className="flex flex-col space-y-4">
              <Link to="/pharmacies" className="text-foreground hover:text-primary transition-colors font-medium py-2" onClick={toggleMenu}>
                Pharmacies
              </Link>
              <Link to="/suivi" className="text-foreground hover:text-primary transition-colors font-medium py-2" onClick={toggleMenu}>
                Suivi
              </Link>
              <Link to="/reglementation" className="text-foreground hover:text-primary transition-colors font-medium py-2" onClick={toggleMenu}>
                Réglementation
              </Link>
              <a href="/#contact" className="text-foreground hover:text-primary transition-colors font-medium py-2" onClick={toggleMenu}>
                Contact
              </a>
              <div className="flex flex-col space-y-2 pt-4">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => { handleAuthAction(); toggleMenu(); }}
                >
                  {user ? (
                    <>
                      <LogOut className="w-4 h-4 mr-2" />
                      Déconnexion
                    </>
                  ) : (
                    <>
                      <User className="w-4 h-4 mr-2" />
                      Connexion
                    </>
                  )}
                </Button>
                {user && (
                  <Button variant="default" size="sm" onClick={() => { handleOrderClick(); toggleMenu(); }}>
                    Commander
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;