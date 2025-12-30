import { Home, UserPlus, Menu, X, Users } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const activeTab = location.pathname;

  const NavLink = ({ children, to, icon: Icon }) => (
    <button
      onClick={() => navigate(to)}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition
        ${activeTab === to
          ? 'bg-indigo-600 text-white'
          : 'text-slate-600 hover:bg-slate-100 hover:text-indigo-600'
        }`}
    >
      {Icon && <Icon size={18} />}
      {children}
    </button>
  );

  return (
    <header className="w-full bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Users className="text-white" size={22} />
          </div>
          <span className="text-xl font-bold">UserMaster</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-2">
          <NavLink to="/" icon={Home}>Home</NavLink>
          <NavLink to="/userAdd" icon={UserPlus}>Add User</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
