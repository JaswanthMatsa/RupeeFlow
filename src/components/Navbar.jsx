import { FiDollarSign, FiSun, FiMoon } from 'react-icons/fi';

const Navbar = ({ darkMode, toggleDarkMode }) => {
    return (
        <nav className="sticky top-0 z-50 flex items-center justify-between w-full h-16 px-6 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
            <div className="flex items-center gap-2">
                <div className="p-2 bg-indigo-600 rounded-lg text-white">
                    <FiDollarSign className="text-xl" />
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                    RupeeFlow
                </h1>
            </div>

            <button
                onClick={toggleDarkMode}
                className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300"
            >
                {darkMode ? <FiSun className="text-xl" /> : <FiMoon className="text-xl" />}
            </button>
        </nav>
    );
};

export default Navbar;
